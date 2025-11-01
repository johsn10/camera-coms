# System Architecture

## Executive Summary

Build a one-way messaging system for church livestreaming. Camera operators use handheld Pico devices to send shorthand and morse code messages. Control room staff view messages on web dashboard in real-time.

## Phase 0: Proof of Concept [2 days]

### Component: Message Send/Receive Test

- **What**: Single Pico sends hardcoded message to dashboard over WiFi
- **Why**: Validate full stack communication works
- **How**:
  - Define: Single MicroPython script on Pico, minimal React dashboard
  - Organize: `pico/main.py`, `web/src/App.tsx`
  - Connect: Pico HTTP POST → Supabase REST API → Dashboard real-time subscription
- **Dependencies**: Supabase project created, Pico W with MicroPython installed
- **Effort**: 2 days

## Phase 1: Core Implementation [5 days]

### Component: Pico Message Sender

- **What**: Pico sends shorthand messages via button presses
- **Why**: Deliver 80% of value - operator can communicate
- **How**:
  - Define: Button handler module, message sender module, LED status module
  - Organize: `pico/src/buttons.py`, `pico/src/sender.py`, `pico/src/led.py`
  - Connect: Button press triggers sender, sender posts to Supabase, LED indicates status
- **Dependencies**: Phase 0 complete
- **Effort**: 1.5 days

### Component: Web Message Dashboard

- **What**: Display messages from all 3 Pico devices in real-time
- **Why**: Control room sees operator messages instantly
- **How**:
  - Define: MessageFeed component, DeviceStatus component, real-time subscription hook
  - Organize: `web/src/components/MessageFeed.tsx`, `web/src/components/DeviceStatus.tsx`, `web/src/hooks/useRealtimeMessages.ts`
  - Connect: Supabase client subscribes to message inserts, components re-render on new data
- **Dependencies**: Phase 0 complete
- **Effort**: 1.5 days

### Component: Supabase Schema

- **What**: Database tables for devices and messages
- **Why**: Store and stream message data
- **How**:
  - Define: `devices` table (id, name, last_seen), `messages` table (id, device_id, content, type, is_urgent, created_at)
  - Organize: `supabase/migrations/001_initial_schema.sql`
  - Connect: RLS policies allow Pico inserts (anon key), dashboard reads (authenticated)
- **Dependencies**: Supabase project exists
- **Effort**: 0.5 days

### Component: WiFi Hardcoded Config

- **What**: Pico connects using hardcoded WiFi credentials
- **Why**: Ship working system, defer captive portal complexity
- **How**:
  - Define: WiFi connection module reads from config file
  - Organize: `pico/src/wifi.py`, `pico/config.json` (gitignored template)
  - Connect: WiFi module called on startup, LED indicates connection status
- **Dependencies**: None
- **Effort**: 0.5 days

### Component: Urgent Message Alert

- **What**: "Take me off air" message triggers visual alert
- **Why**: Critical communication cannot be missed
- **How**:
  - Define: UrgentAlert component watches for is_urgent flag
  - Organize: `web/src/components/UrgentAlert.tsx`
  - Connect: Real-time subscription filters urgent messages, component displays modal/toast
- **Dependencies**: Web dashboard complete
- **Effort**: 1 day

## Phase 2+: Future Iterations

- Captive portal WiFi configuration (replace hardcoded credentials)
- Morse code button and decoder
- Additional shorthand message buttons (buttons 2-4)
- Message history filtering and search
- Authentication for web dashboard (currently open)
- Device registration and management
- Battery level monitoring
- Message retry queue for WiFi disconnections
- Audio alerts for urgent messages
- Mobile-responsive dashboard
- 3D printed enclosure design

## Critical Decisions Required

**WiFi Credentials in Phase 1**: Use hardcoded credentials or build captive portal now?
- **Recommendation**: Hardcoded. Ship working system in 1 week, add portal in Phase 2.

**Authentication in Phase 1**: Require login or leave dashboard open?
- **Recommendation**: Open dashboard. Single shared login deferred to Phase 2 since church network is trusted.

**Morse Code in Phase 1**: Include or shorthand-only?
- **Recommendation**: Shorthand-only. Morse adds significant complexity, defer to Phase 2.

## Questions for Clarification

None - requirements are clear and scoped for Phase 1 delivery.
