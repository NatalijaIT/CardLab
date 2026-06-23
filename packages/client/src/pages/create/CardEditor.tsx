import './CardEditor.css';
import { CardEditorState } from './cardEditorTypes';
import { DEFAULT_COLORS } from './cardEditorData';
import SectionHeader from '../../shared/components/SectionHeader';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';

const DEFAULT_STATE: CardEditorState = {
  title: '',
  recipientName: '',
  message: '',
  backgroundColor: DEFAULT_COLORS[0],
};

interface CardEditorProps {
  state?: CardEditorState;
  onChange: (state: CardEditorState) => void;
  onBack: () => void;
  onSave: (state: CardEditorState) => void;
}

export default function CardEditor({ state = DEFAULT_STATE, onChange, onBack, onSave }: CardEditorProps) {
  const handleField = (field: keyof CardEditorState, value: string) => {
    onChange({ ...state, [field]: value });
  };

  return (
    <div className="card-editor">
      <div className="editor-header">
        <Button label="← Back" onClick={onBack} variant="secondary" />
        <SectionHeader title="Create New Card" subtitle="Customize your card" />
      </div>

      <div className="editor-container">
        <div className="editor-form">
          <div className="form-group">
            <label htmlFor="title">Card Title</label>
            <input
              id="title"
              type="text"
              value={state.title}
              onChange={(e) => handleField('title', e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="recipient">Recipient Name</label>
            <input
              id="recipient"
              type="text"
              placeholder="Enter recipient name"
              value={state.recipientName}
              onChange={(e) => handleField('recipientName', e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              value={state.message}
              onChange={(e) => handleField('message', e.target.value)}
              className="form-textarea"
              rows={6}
            />
          </div>

          <div className="form-group">
            <label>Background Color</label>
            <div className="color-picker">
              {DEFAULT_COLORS.map((color) => (
                <button
                  key={color}
                  className={`color-option ${state.backgroundColor === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => handleField('backgroundColor', color)}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div className="form-actions">
            <Button label="Save Card" onClick={() => onSave(state)} variant="primary" />
          </div>
        </div>

        <div className="editor-preview">
          <div className="preview-label">Preview</div>
          <Card className="card-preview">
            <div className="card-content" style={{ backgroundColor: state.backgroundColor }}>
              <h2 className="card-title">{state.title}</h2>
              {state.recipientName && (
                <div className="card-recipient">for {state.recipientName}</div>
              )}
              <div className="card-message">{state.message}</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
