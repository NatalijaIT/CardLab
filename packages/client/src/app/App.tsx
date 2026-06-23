import { useState } from 'react';
import './App.css';
import { CardEditorState } from '../pages/create/cardEditorTypes';
import CardEditor from '../pages/create/CardEditor';
import HomePage from '../pages/home/HomePage';

type AppView = 'home' | 'create';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [cardState, setCardState] = useState<CardEditorState>();

  const handleCreateNew = () => {
    setView('create');
  };

  const handleSave = (state: CardEditorState) => {
    alert(JSON.stringify(state)); // still in progress
    console.log('saved card', state); // still in progress
    // setView('home');
  };

  const handleBack = () => {
    setView('home');
  };

  return (
    <>
      {view === 'home' && (
        <HomePage onCreateNew={handleCreateNew} />
      )}

      {view === 'create' && (
        <div className="app">
          <header className="app-header">
            <div className="app-logo" onClick={handleBack} style={{ cursor: 'pointer' }}>
              <span className="logo-icon">🎨</span>
              <h1 className="logo-text">CardLab</h1>
            </div>
          </header>
          <main className="app-content">
            <CardEditor
              state={cardState}
              onChange={setCardState}
              onBack={handleBack}
              onSave={handleSave}
            />
          </main>
        </div>
      )}
    </>
  );
}
