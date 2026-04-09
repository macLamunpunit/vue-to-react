import React from 'react';

/**
 * Section 08: Events
 * 
 * Vue 2 (Options API) equivalent:
 * <template>
 *   <button @click="handleClick">Simple Click</button>
 *   <button @click="greet('World')">Click with Arg</button>
 * </template>
 * 
 * <script>
 * export default {
 *   methods: {
 *     handleClick(event) { console.log(event) },
 *     greet(name) { alert('Hello ' + name) }
 *   }
 * }
 * </script>
 */

const EventsExample = () => {
  const handleClick = (e) => {
    console.log('Button clicked!', e.target);
    alert('Simple click event!');
  };

  const handleGreet = (name) => {
    alert(`Hello, ${name}!`);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>08 - Events</h2>
      <p>React uses camelCase event names like <code>onClick</code> instead of <code>@click</code>.</p>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={handleClick}>
          Simple Click
        </button>

        {/* Passing arguments requires an arrow function wrapper */}
        <button onClick={() => handleGreet('React Learner')}>
          Greet with Name
        </button>
      </div>
    </div>
  );
};

export default EventsExample;
