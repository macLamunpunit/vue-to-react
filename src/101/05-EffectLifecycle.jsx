import React, { useState, useEffect } from 'react';

/**
 * Section 05: Lifecycle and Watchers
 * 
 * Vue 2 (Options API) equivalent:
 * <script>
 * export default {
 *   data() { return { data: null, count: 0 } },
 *   mounted() {
 *     console.log('Mounted - component ready');
 *     this.fetchData();
 *   },
 *   watch: {
 *     count(newVal) {
 *       console.log('Count changed to:', newVal);
 *     }
 *   }
 * }
 * </script>
 */

const EffectLifecycleExample = () => {
  const [count, setCount] = useState(0);
  const [mockData, setMockData] = useState('Loading...');

  // Equivalent to mounted(): useEffect with empty dependency array []
  useEffect(() => {
    console.log('Effect: Component mounted (like Vue mounted)');
    const timer = setTimeout(() => {
      setMockData('Success: Data fetched from API!');
    }, 2000);

    // Optional: Return a cleanup function (like Vue destroyed/beforeDestroy)
    return () => clearTimeout(timer);
  }, []);

  // Equivalent to watch: useEffect with dependency [count]
  useEffect(() => {
    if (count > 0) {
      console.log(`Effect: Count changed to ${count} (like Vue watcher)`);
    }
  }, [count]);

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>05 - Effect & Lifecycle (useEffect)</h2>
      <p><code>useEffect</code> combines <code>mounted</code>, <code>updated</code>, and <code>destroyed</code> lifecycles and <code>watchers</code> into one API.</p>
      <p><strong>API Data:</strong> {mockData}</p>
      <button onClick={() => setCount(c => c + 1)}>Watch Count: {count}</button>
    </div>
  );
};

export default EffectLifecycleExample;
