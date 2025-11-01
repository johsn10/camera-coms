import { supabase } from '../lib/supabase';

/**
 * Test Supabase connection and insert a sample message
 * Run this in the browser console to verify everything is working
 */
export async function testSupabaseConnection() {
  console.log('Testing Supabase connection...');

  try {
    // Test 1: Check if we can connect
    console.log('1. Testing connection...');
    const { data: devices, error: devicesError } = await supabase
      .from('devices')
      .select('*');

    if (devicesError) {
      console.error('Error connecting to devices table:', devicesError);
      return;
    }
    console.log('✓ Connected successfully!');
    console.log('Current devices:', devices);

    // Test 2: Insert a test device (if none exists)
    console.log('\n2. Creating test device...');
    const { data: newDevice, error: insertDeviceError } = await supabase
      .from('devices')
      .insert({
        name: 'Test Camera 1',
      })
      .select()
      .single();

    if (insertDeviceError) {
      console.error('Error inserting device:', insertDeviceError);
      return;
    }
    console.log('✓ Device created:', newDevice);

    // Test 3: Insert a test message
    console.log('\n3. Creating test message...');
    const { data: newMessage, error: insertMessageError } = await supabase
      .from('messages')
      .insert({
        device_id: newDevice.id,
        content: 'Test message from dashboard',
        type: 'test',
        is_urgent: false,
      })
      .select()
      .single();

    if (insertMessageError) {
      console.error('Error inserting message:', insertMessageError);
      return;
    }
    console.log('✓ Message created:', newMessage);

    // Test 4: Query all messages
    console.log('\n4. Fetching all messages...');
    const { data: messages, error: messagesError } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (messagesError) {
      console.error('Error fetching messages:', messagesError);
      return;
    }
    console.log('✓ Messages fetched:', messages);

    console.log('\n✅ All tests passed! Supabase is configured correctly.');
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Make it available globally in the browser console
if (typeof window !== 'undefined') {
  (window as any).testSupabase = testSupabaseConnection;
}
