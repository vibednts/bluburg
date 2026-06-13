import { useEffect, useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  fetchBurgersFromFirestore,
  saveBurger,
  deleteBurger,
  uploadBurgerImage,
  seedBurgersIfEmpty,
} from '../../firebase/firestore';
import { burgers as defaultBurgers } from '../../data/burgers';

const emptyForm = {
  id: '',
  name: '',
  description: '',
  price: '',
  image: '',
  category: 'класичні',
  popular: false,
  ingredients: '',
};

export default function AdminMenu() {
  const [burgers, setBurgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    await seedBurgersIfEmpty();
    const data = await fetchBurgersFromFirestore();
    setBurgers(data || defaultBurgers);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openEdit = (burger) => {
    setEditing(burger.id);
    setForm({
      id: burger.id,
      name: burger.name,
      description: burger.description,
      price: String(burger.price),
      image: burger.image,
      category: burger.category,
      popular: burger.popular || false,
      ingredients: (burger.ingredients || []).join(', '),
    });
  };

  const openNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, id: `burger-${Date.now()}` });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadBurgerImage(file, form.id);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      alert(err.message || 'Помилка завантаження фото');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const burger = {
      id: form.id,
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image: form.image,
      category: form.category,
      popular: form.popular,
      ingredients: form.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
      order: burgers.findIndex((b) => b.id === form.id),
    };

    try {
      await saveBurger(burger);
      setEditing(null);
      await load();
    } catch (err) {
      alert(err.message || 'Помилка збереження');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Видалити цей бургер?')) return;
    await deleteBurger(id);
    await load();
  };

  return (
    <AdminLayout>
      <div className="admin-section">
        <div className="admin-section__header">
          <h2>Меню</h2>
          <button type="button" className="btn btn--primary btn--sm" onClick={openNew}>
            + Додати бургер
          </button>
        </div>

        {loading ? (
          <p>Завантаження...</p>
        ) : (
          <div className="admin-menu-grid">
            {burgers.map((burger) => (
              <div key={burger.id} className="admin-card admin-menu-item">
                <img src={burger.image} alt={burger.name} className="admin-menu-item__img" />
                <div className="admin-menu-item__body">
                  <h3>{burger.name}</h3>
                  <p>{burger.price} ₴ · {burger.category}</p>
                  <div className="admin-menu-item__actions">
                    <button type="button" className="btn btn--outline btn--sm" onClick={() => openEdit(burger)}>
                      Редагувати
                    </button>
                    <button type="button" className="btn btn--outline btn--sm admin-btn-danger" onClick={() => handleDelete(burger.id)}>
                      Видалити
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {editing && (
          <div className="admin-modal-overlay" onClick={() => setEditing(null)}>
            <form className="admin-card admin-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSave}>
              <h3>{editing === 'new' ? 'Новий бургер' : 'Редагування'}</h3>

              <label className="form-field">
                <span>Назва</span>
                <input name="name" value={form.name} onChange={handleChange} required />
              </label>

              <label className="form-field">
                <span>Опис</span>
                <textarea name="description" value={form.description} onChange={handleChange} rows={2} required />
              </label>

              <div className="admin-form__row">
                <label className="form-field">
                  <span>Ціна (₴)</span>
                  <input name="price" type="number" value={form.price} onChange={handleChange} required min="1" />
                </label>
                <label className="form-field">
                  <span>Категорія</span>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="класичні">Класичні</option>
                    <option value="курячі">Курячі</option>
                    <option value="гострі">Гострі</option>
                    <option value="вегетаріанські">Вегетаріанські</option>
                  </select>
                </label>
              </div>

              <label className="form-field">
                <span>Інгредієнти (через кому)</span>
                <input name="ingredients" value={form.ingredients} onChange={handleChange} />
              </label>

              <label className="form-field admin-checkbox">
                <input name="popular" type="checkbox" checked={form.popular} onChange={handleChange} />
                <span>Хіт продажів</span>
              </label>

              <div className="form-field">
                <span>Фото</span>
                {form.image && <img src={form.image} alt="" className="admin-form__preview" />}
                <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                {uploading && <small>Завантаження на Firebase Storage...</small>}
                <input name="image" value={form.image} onChange={handleChange} placeholder="URL фото" />
              </div>

              <div className="admin-form__actions">
                <button type="button" className="btn btn--outline" onClick={() => setEditing(null)}>Скасувати</button>
                <button type="submit" className="btn btn--primary" disabled={saving}>
                  {saving ? 'Збереження...' : 'Зберегти'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
