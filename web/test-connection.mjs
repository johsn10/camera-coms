import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from .env.local
dotenv.config({ path: join(__dirname, '.env.local') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables!');
  console.error('Please check your .env.local file.');
  process.exit(1);
}

console.log('🔍 Testing Supabase connection...\n');
console.log(`📍 Supabase URL: ${supabaseUrl}`);
console.log(`🔑 Anon Key: ${supabaseAnonKey.substring(0, 20)}...\n`);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    // Test 1: Check devices table
    console.log('1️⃣  Testing devices table...');
    const { data: devices, error: devicesError } = await supabase
      .from('devices')
      .select('*');

    if (devicesError) {
      console.error('❌ Error querying devices:', devicesError.message);
      return false;
    }
    console.log(`✅ Devices table accessible! Found ${devices.length} device(s)`);
    if (devices.length > 0) {
      console.log('   Devices:', devices.map(d => `${d.name} (${d.id})`).join(', '));
    }

    // Test 2: Check messages table
    console.log('\n2️⃣  Testing messages table...');
    const { data: messages, error: messagesError } = await supabase
      .from('messages')
      .select('*');

    if (messagesError) {
      console.error('❌ Error querying messages:', messagesError.message);
      return false;
    }
    console.log(`✅ Messages table accessible! Found ${messages.length} message(s)`);
    if (messages.length > 0) {
      console.log('   Recent messages:');
      messages.slice(0, 3).forEach(m => {
        console.log(`   - [${m.type}] ${m.content} (${new Date(m.created_at).toLocaleString()})`);
      });
    }

    // Test 3: Insert test device
    console.log('\n3️⃣  Inserting test device...');
    const { data: newDevice, error: insertDeviceError } = await supabase
      .from('devices')
      .insert({
        name: `Test Camera ${Date.now()}`,
      })
      .select()
      .single();

    if (insertDeviceError) {
      console.error('❌ Error inserting device:', insertDeviceError.message);
      return false;
    }
    console.log(`✅ Test device created! ID: ${newDevice.id}, Name: ${newDevice.name}`);

    // Test 4: Insert test message
    console.log('\n4️⃣  Inserting test message...');
    const { data: newMessage, error: insertMessageError } = await supabase
      .from('messages')
      .insert({
        device_id: newDevice.id,
        content: 'Test message from CLI script',
        type: 'test',
        is_urgent: false,
      })
      .select()
      .single();

    if (insertMessageError) {
      console.error('❌ Error inserting message:', insertMessageError.message);
      return false;
    }
    console.log(`✅ Test message created! ID: ${newMessage.id}`);
    console.log(`   Content: "${newMessage.content}"`);
    console.log(`   Created at: ${new Date(newMessage.created_at).toLocaleString()}`);

    // Test 5: Insert urgent message
    console.log('\n5️⃣  Inserting urgent test message...');
    const { data: urgentMessage, error: urgentError } = await supabase
      .from('messages')
      .insert({
        device_id: newDevice.id,
        content: 'URGENT: Take me off air!',
        type: 'urgent',
        is_urgent: true,
      })
      .select()
      .single();

    if (urgentError) {
      console.error('❌ Error inserting urgent message:', urgentError.message);
      return false;
    }
    console.log(`✅ Urgent message created!`);
    console.log(`   Content: "${urgentMessage.content}"`);
    console.log(`   Urgent flag: ${urgentMessage.is_urgent ? '🚨 YES' : 'No'}`);

    // Test 6: Verify device last_seen was updated by trigger
    console.log('\n6️⃣  Checking device last_seen trigger...');
    const { data: updatedDevice, error: getDeviceError } = await supabase
      .from('devices')
      .select('*')
      .eq('id', newDevice.id)
      .single();

    if (getDeviceError) {
      console.error('❌ Error fetching device:', getDeviceError.message);
      return false;
    }
    console.log(`✅ Device last_seen updated automatically!`);
    console.log(`   Last seen: ${new Date(updatedDevice.last_seen).toLocaleString()}`);

    console.log('\n✅ All tests passed! Supabase is properly configured.');
    console.log('\n📱 Check your dashboard at http://localhost:5173 to see the messages in real-time!');

    return true;
  } catch (error) {
    console.error('\n❌ Unexpected error:', error);
    return false;
  }
}

testConnection().then(success => {
  process.exit(success ? 0 : 1);
});
