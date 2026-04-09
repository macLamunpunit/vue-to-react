import React, { useState, useMemo, useRef } from 'react';

/**
 * Section 04: Computed Properties
 * 
 * Vue 2 (Options API) equivalent:
 * <script>
 * export default {
 *   data() {
 *     return { firstName: 'Jane', lastName: 'Doe' }
 *   },
 *   computed: {
 *     fullName() {
 *       return `${this.firstName} ${this.lastName}`;
 *     }
 *   }
 * }
 * </script>
 */

const ComputedExample = () => {
  const [firstName, setFirstName] = useState('Jane');
  const [lastName, setLastName] = useState('Doe');
  /** Unrelated state: triggers re-renders without changing first/last name */
  const [tick, setTick] = useState(0);

  const renderCountRef = useRef(0);
  const directCalcCountRef = useRef(0);
  const memoCalcCountRef = useRef(0);

  renderCountRef.current += 1;

  // Option A: Just a regular variable (re-calculated every render)
  // This is usually fine for simple calculations!
  directCalcCountRef.current += 1;
  const fullName = `${firstName} ${lastName}`;

  // Option B: useMemo (equivalent to Vue computed, only re-calculates if dependencies change)
  const memoizedFullName = useMemo(() => {
    memoCalcCountRef.current += 1;
    return `${firstName} ${lastName}`;
  }, [firstName, lastName]);

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px', borderRadius: '8px' }}>
      <h2>04 - Computed (useMemo)</h2>
      <p>In React, any variable declared in the component body is re-calculated on every render. Use <code>useMemo</code> for expensive calculations.</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
        <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First Name" />
        <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last Name" />
        
      </div>

   

      <p><strong>Full Name (Direct):</strong> {fullName}</p>
      <p><strong>Full Name (useMemo):</strong> {memoizedFullName}</p>


<hr />

      <button type="button" onClick={() => setTick((n) => n + 1)}>
          Re-render only (tick: {tick})
        </button>
      <div
        style={{
          fontSize: '13px',
          lineHeight: 1.6,
          marginBottom: '12px',
          padding: '10px 12px',
          background: '#f6f8fa',
          borderRadius: '6px',
        }}
      >
        <p style={{ margin: '0 0 6px' }}>
          <strong>Component renders</strong> (runs whole function again):{' '}
          <code>{renderCountRef.current}</code>
        </p>
        <p style={{ margin: '0 0 6px' }}>
          <strong>Direct fullName “calculations”</strong> (line runs every render):{' '}
          <code>{directCalcCountRef.current}</code>
          {' — matches renders; click “Re-render only” and both go up together.'}
        </p>
        <p style={{ margin: 0 }}>
          <strong>useMemo recalculations</strong> (callback runs only when{' '}
          <code>firstName</code>/<code>lastName</code> change): <code>{memoCalcCountRef.current}</code>
          {' — stays flat when you only use “Re-render only”.'}
        </p>
      </div>
    </div>
  );
};

export default ComputedExample;
