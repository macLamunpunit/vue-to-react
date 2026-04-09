import React, { useState } from 'react';

/**
 * Section 09: Two-Way Binding (Controlled Components)
 * 
 * Vue 2 (Options API) equivalent:
 * <template>
 *   <div>
 *     <input v-model="message" />
 *     <p>The message is: {{ message }}</p>
 *   </div>
 * </template>
 * 
 * <script>
 * export default {
 *   data() { return { message: 'Hello Vue' } }
 * }
 * </script>
 */

const TwoWayBindingExample = () => {
  const [message, setMessage] = useState('Hello React');

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>09 - Two-Way Binding (Controlled)</h2>
      <p>React doesn't have <code>v-model</code>. We manually "wire up" the value and the <code>onChange</code> event.</p>
      
      <input 
        type="text" 
        value={message} 
        onChange={(e) => setMessage(e.target.value)}
        style={{ padding: '8px', width: '250px', fontSize: '16px' }}
      />
      
      <p style={{ marginTop: '10px' }}>
        <strong>Live Preview:</strong> {message}
      </p>
      
      <button onClick={() => setMessage('')} style={{ fontSize: '12px' }}>
        Clear Input
      </button>
    </div>
  );
};

export default TwoWayBindingExample;
