import React from 'react';

/**
 * Section 07: Lists
 * 
 * Vue 2 (Options API) equivalent:
 * <template>
 *   <ul>
 *     <li v-for="item in items" :key="item.id">
 *       {{ item.text }}
 *     </li>
 *   </ul>
 * </template>
 * 
 * <script>
 * export default {
 *   data() {
 *     return {
 *       items: [{ id: 1, text: 'Learn React' }, { id: 2, text: 'Build App' }]
 *     }
 *   }
 * }
 * </script>
 */

const ListsExample = () => {
  const tasks = [
    { id: 1, name: 'Understand JSX', status: 'Done' },
    { id: 2, name: 'Master Hooks', status: 'In Progress' },
    { id: 3, name: 'Convert Vue apps', status: 'Pending' },
  ];

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>07 - Lists (.map)</h2>
      <p>React uses the standard <code>.map()</code> array method instead of <code>v-for</code>.</p>
      <ul style={{ paddingLeft: '20px' }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: '4px' }}>
            <strong>{task.name}</strong> - <span>{task.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListsExample;
