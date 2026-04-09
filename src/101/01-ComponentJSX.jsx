import React from 'react';

/**
 * Section 01: Component JSX Structure
 * 
 * Vue 2 (Options API) equivalent:
 * <template>
 *   <div class="card">
 *     <h1>{{ title }}</h1>
 *     <p>Welcome to the React workshop!</p>
 *   </div>
 * </template>
 * 
 * <script>
 * export default {
 *   data() {
 *     return { title: 'Component & JSX' }
 *   }
 * }
 * </script>
 */

const ComponentJSX = () => {
  const title = '01 - Component & JSX';

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>{title}</h2>
      <p>In React, we use JSX (JavaScript XML) instead of Vue templates. This allows us to use standard JavaScript expressions directly inside our "HTML".</p>
      <div className="alert">
        <strong>Tip:</strong> Use <code>className</code> instead of <code>class</code>, and <code>{"{ }"}</code> for dynamic values.
      </div>
    </div>
  );
};

export default ComponentJSX;
