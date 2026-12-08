import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../actions/action';

export default function AddItem({ classes, configured, onChange }) {
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDropAccepted: ([next]) => setFile(next)
  });

  async function submit(event) {
    event.preventDefault();
    if (saving || !configured) return;

    const form = new FormData(event.currentTarget);
    const data = {
      name: String(form.get('name') || '').trim(),
      subtitle: String(form.get('subtitle') || '').trim(),
      describe: String(form.get('describe') || '').trim(),
      price: String(form.get('price') || '').trim() || 'N/A'
    };
    if (!data.name) return;

    setSaving(true);
    setError('');
    try {
      await addItem(data, classes.find(entry => entry.id === form.get('classId')), file);
      await onChange();
      navigate('/');
    } catch {
      setError('無法儲存項目，請稍後再試。');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="container" onSubmit={submit}>
      <fieldset>
        <legend>分類</legend>
        {classes.map((entry, index) => (
          <label key={entry.id}>
            <input type="radio" name="classId" value={entry.id} defaultChecked={index === 0} />
            {entry.get('name')}
          </label>
        ))}
      </fieldset>
      <label className="form-group">名稱<input name="name" className="form-control" required /></label>
      <label className="form-group">副標題<input name="subtitle" className="form-control" /></label>
      <label className="form-group">描述<textarea name="describe" className="form-control" /></label>
      <label className="form-group">價格<input name="price" className="form-control" /></label>
      <div {...getRootProps({ className: 'well', role: 'button', 'aria-label': '選擇圖片' })}>
        <input {...getInputProps()} />
        {file ? file.name : '拖放圖片或點擊選擇圖片'}
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={!configured || saving}>送出</button>
    </form>
  );
}
