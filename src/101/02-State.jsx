import React, { useState } from 'react';

/**
 * Section 02: State Management
 * 
 * Vue 2 (Options API) equivalent:
 * <script>
 * export default {
 *   data() {
 *     return {
 *       count: 0
 *     }
 *   },
 *   methods: {
 *     increment() {
 *       this.count++;
 *     }
 *   }
 * }
 * </script>
 * 
 * <template>
 *   <button @click="increment">Count: {{ count }}</button>
 * </template>
 */

const StateExample = () => {
  // useState returns [stateValue, setterFunction]
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>02 - State (useState)</h2>
      <p>React state is managed via the <code>useState</code> hook. Unlike Vue's <code>this.count++</code>, React state is immutable—you must use the setter function.</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '8px 16px', cursor: 'pointer' }}
      >
        Count is: {count}
      </button>
    </div>
  );
};

export default StateExample;
