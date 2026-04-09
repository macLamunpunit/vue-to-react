import React, { useState } from 'react';

/**
 * Section 06: Conditionals
 * 
 * Vue 2 (Options API) equivalent:
 * <template>
 *   <div>
 *     <h3 v-if="isLoggedIn">Welcome Back!</h3>
 *     <h3 v-else>Please log in.</h3>
 *     <p v-show="showDetails">Here are some hidden details.</p>
 *   </div>
 * </template>
 */

const ConditionalsExample = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDetails, setShowDetails] = useState(true);

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>06 - Conditionals</h2>
      <p>React uses JavaScript logic (ternary operators or <code>&&</code>) instead of <code>v-if</code> / <code>v-else</code>.</p>
      
      <div style={{ marginBottom: '10px' }}>
        {isLoggedIn ? (
          <h3 style={{ color: 'green' }}>Welcome back, User!</h3>
        ) : (
          <h3 style={{ color: 'red' }}>Please log in to continue.</h3>
        )}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Log Out' : 'Log In'}
        </button>
      </div>

      <div>
        <label style={{ cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            checked={showDetails} 
            onChange={() => setShowDetails(!showDetails)} 
          />
          Show Details (v-show equivalent)
        </label>
        
        {/* v-show equivalent: logic still renders, but controlled by CSS/presence */}
        {showDetails && (
          <p style={{ background: '#eee', padding: '5px', marginTop: '5px' }}>
            React logic: If <code>showDetails</code> is true, this paragraph is rendered.
          </p>
        )}
      </div>
    </div>
  );
};

export default ConditionalsExample;
