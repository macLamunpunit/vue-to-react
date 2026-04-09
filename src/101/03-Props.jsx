import React from 'react';

/**
 * Section 03: Props
 * 
 * Vue 2 (Options API) equivalent:
 * <!-- Child.vue -->
 * <script>
 * export default {
 *   props: {
 *     message: String,
 *     user: Object
 *   }
 * }
 * </script>
 * <template>
 *   <div>{{ message }} - {{ user.name }}</div>
 * </template>
 * 
 * <!-- Parent.vue -->
 * <Child message="Hello" :user="{ name: 'John' }" />
 */

const UserProfile = ({ message, user }) => {
  return (
    <div style={{ background: '#f9f9f9', padding: '10px', marginTop: '10px' }}>
      <p><strong>Message:</strong> {message}</p>
      <p><strong>User:</strong> {user.name} ({user.role})</p>
    </div>
  );
};

const PropsExample = () => {
  const userData = { name: 'React Developer', role: 'Frontend Engineer' };

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>03 - Props</h2>
      <p>Props are passed as attributes to components, similar to Vue, but are received as the first argument (usually destructured) in the function.</p>
      <UserProfile 
        message="Passing data from parent to child!" 
        user={userData} 
      />
    </div>
  );
};

export default PropsExample;
