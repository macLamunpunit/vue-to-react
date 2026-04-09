import React, { useState } from 'react';
import ComponentJSX from './101/01-ComponentJSX';
import StateExample from './101/02-State';
import PropsExample from './101/03-Props';
import ComputedExample from './101/04-Computed';
import EffectLifecycleExample from './101/05-EffectLifecycle';
import ConditionalsExample from './101/06-Conditionals';
import ListsExample from './101/07-Lists';
import EventsExample from './101/08-Events';
import TwoWayBindingExample from './101/09-TwoWayBinding';
import AssignmentRoot from './assignment/AssignmentRoot';
import Assignment102Root from './assignment2/AssignmentRoot';
import Workshop102Root from './102/Workshop102Root';

const sections = [
  { id: '01', label: '01 - JSX', component: <ComponentJSX /> },
  { id: '02', label: '02 - State', component: <StateExample /> },
  { id: '03', label: '03 - Props', component: <PropsExample /> },
  { id: '04', label: '04 - Computed', component: <ComputedExample /> },
  { id: '05', label: '05 - Effect', component: <EffectLifecycleExample /> },
  { id: '06', label: '06 - Conditionals', component: <ConditionalsExample /> },
  { id: '07', label: '07 - Lists', component: <ListsExample /> },
  { id: '08', label: '08 - Events', component: <EventsExample /> },
  { id: '09', label: '09 - Binding', component: <TwoWayBindingExample /> },
];

/**
 * Main Workshop Application with Tab Navigation
 */
function App() {
  const [activeTab, setActiveTab] = useState(sections[0].id);
  const [appMode, setAppMode] = useState('demo');
  /** @type {'101' | '102'} */
  const [demoCourse, setDemoCourse] = useState('101');
  /** @type {'101' | '102'} */
  const [assignmentCourse, setAssignmentCourse] = useState('101');

  const activeSection = sections.find(s => s.id === activeTab);

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto', 
      padding: '40px 20px', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#61dafb', backgroundColor: '#282c34', padding: '20px', borderRadius: '10px', marginBottom: '10px' }}>
          Vue 2 to React 101
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setAppMode('demo')}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              backgroundColor: appMode === 'demo' ? '#282c34' : '#e8e8e8',
              color: appMode === 'demo' ? '#61dafb' : '#333',
            }}
          >
            ตัวอย่าง (Demo)
          </button>
          <button
            type="button"
            onClick={() => setAppMode('assignment')}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              backgroundColor: appMode === 'assignment' ? '#282c34' : '#e8e8e8',
              color: appMode === 'assignment' ? '#61dafb' : '#333',
            }}
          >
            แบบฝึกหัด (Assignment)
          </button>
        </div>
      </header>

      {appMode === 'assignment' ? (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '20px',
            }}
          >
            <button
              type="button"
              onClick={() => setAssignmentCourse('101')}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: assignmentCourse === '101' ? '#282c34' : '#e8e8e8',
                color: assignmentCourse === '101' ? '#61dafb' : '#333',
              }}
            >
              101 — พื้นฐาน
            </button>
            <button
              type="button"
              onClick={() => setAssignmentCourse('102')}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: assignmentCourse === '102' ? '#282c34' : '#e8e8e8',
                color: assignmentCourse === '102' ? '#61dafb' : '#333',
              }}
            >
              102 — Rick API
            </button>
          </div>
          {assignmentCourse === '102' ? <Assignment102Root /> : <AssignmentRoot />}
        </>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '20px',
            }}
          >
            <button
              type="button"
              onClick={() => setDemoCourse('101')}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: demoCourse === '101' ? '#282c34' : '#e8e8e8',
                color: demoCourse === '101' ? '#61dafb' : '#333',
              }}
            >
              101 — พื้นฐาน
            </button>
            <button
              type="button"
              onClick={() => setDemoCourse('102')}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: demoCourse === '102' ? '#282c34' : '#e8e8e8',
                color: demoCourse === '102' ? '#61dafb' : '#333',
              }}
            >
              102 — Production
            </button>
          </div>

          {demoCourse === '102' ? (
            <main style={{ minHeight: '400px', animation: 'fadeIn 0.3s ease' }}>
              <style>
                {`
                  @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                  }
                `}
              </style>
              <Workshop102Root />
            </main>
          ) : (
            <>
              {/* Tab Navigation Bar */}
              <nav style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '30px',
                borderBottom: '2px solid #eee',
                paddingBottom: '15px'
              }}>
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveTab(section.id)}
                    style={{
                      padding: '10px 16px',
                      cursor: 'pointer',
                      border: 'none',
                      borderRadius: '6px',
                      backgroundColor: activeTab === section.id ? '#61dafb' : '#f0f0f0',
                      color: activeTab === section.id ? '#000' : '#333',
                      fontWeight: activeTab === section.id ? 'bold' : 'normal',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>

              <main style={{ minHeight: '400px', animation: 'fadeIn 0.3s ease' }}>
                <style>
                  {`
                    @keyframes fadeIn {
                      from { opacity: 0; transform: translateY(10px); }
                      to { opacity: 1; transform: translateY(0); }
                    }
                  `}
                </style>
                {activeSection ? activeSection.component : <p>Select a section</p>}
              </main>
            </>
          )}
        </>
      )}

      <footer style={{ textAlign: 'center', marginTop: '60px', color: '#999', borderTop: '1px solid #eee', padding: '20px' }}>
        <p>Interactive Workshop Mode Enabled</p>
      </footer>
    </div>
  );
}

export default App;
