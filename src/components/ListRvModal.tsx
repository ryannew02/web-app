import { useState, useCallback } from 'react'
import { type Listing } from '../data/listings'
const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1532974297617-c0f05fe48639?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1517856497829-3047e3fffa41?w=600&h=450&fit=crop',
]
const FALLBACK = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop'
interface ListRvModalProps { onClose: () => void; onAddListing: (listing: Listing) => void }
interface Errors { title?: string; location?: string; state?: string; pricePerNight?: string; sleeps?: string; lengthFt?: string; description?: string }
export default function ListRvModal({ onClose, onAddListing }: ListRvModalProps) {
  const [form, setForm] = useState({ title: '', category: 'Camper van', location: '', state: '', pricePerNight: '', sleeps: '', lengthFt: '', description: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES[0])
  const [urlInput, setUrlInput] = useState('')
  const set = useCallback((f: string, v: string) => { setForm(p => ({ ...p, [f]: v })); setErrors(p => ({ ...p, [f]: undefined })) }, [])
  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.location.trim()) e.location = 'City is required'
    if (!form.state.trim() || form.state.trim().length < 2) e.state = '2-letter state code required'
    if (!form.pricePerNight) e.pricePerNight = 'Price is required'
    else { const p = Number(form.pricePerNight); if (p < 25 || p > 1500) e.pricePerNight = 'Price must be $25-$1,500' }
    if (!form.sleeps) e.sleeps = 'Sleeps is required'
    else { const s = Number(form.sleeps); if (s < 1 || s > 12) e.sleeps = 'Sleeps must be 1-12' }
    if (!form.lengthFt) e.lengthFt = 'Length is required'
    else { const l = Number(form.lengthFt); if (l < 5 || l > 100) e.lengthFt = 'Length must be 5-100 ft' }
    if (!form.description.trim()) e.description = 'Description is required'
    setErrors(e); return Object.keys(e).length === 0
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); if (!validate()) return
    const img = urlInput.trim() || selectedImage || FALLBACK
    onAddListing({ id: Date.now(), title: form.title.trim(), category: form.category, location: form.location.trim(), state: form.state.trim().toUpperCase(), pricePerNight: Number(form.pricePerNight), sleeps: Number(form.sleeps), lengthFt: Number(form.lengthFt), rating: 5.0, reviews: 0, imageUrl: img, description: form.description.trim(), userCreated: true })
  }
  const previewImage = urlInput.trim() || selectedImage || FALLBACK
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label="List your RV">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <h2 className="font-serif text-2xl font-bold text-gray-900">List Your RV</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label="Close">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title *</label>
            <input type="text" value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. 2024 Winnebago Revel Camper Van"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.title ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Category *</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200">
              {['Camper van','Small trailer','Vintage','Pets','Value','Cars','Popular'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">City *</label>
              <input type="text" value={form.location} onChange={e => set('location', e.target.value)} placeholder="City"
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.location ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
              {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">State *</label>
              <input type="text" value={form.state} onChange={e => set('state', e.target.value.toUpperCase())} placeholder="CA" maxLength={2}
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.state ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
              {errors.state && <p className="mt-1 text-xs text-red-600">{errors.state}</p>}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Price/Night ($) *</label>
              <input type="number" value={form.pricePerNight} onChange={e => set('pricePerNight', e.target.value)} placeholder="200" min={1}
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.pricePerNight ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
              {errors.pricePerNight && <p className="mt-1 text-xs text-red-600">{errors.pricePerNight}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Sleeps *</label>
              <input type="number" value={form.sleeps} onChange={e => set('sleeps', e.target.value)} placeholder="4" min={1}
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.sleeps ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
              {errors.sleeps && <p className="mt-1 text-xs text-red-600">{errors.sleeps}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Length (ft) *</label>
              <input type="number" value={form.lengthFt} onChange={e => set('lengthFt', e.target.value)} placeholder="25" min={1}
                className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.lengthFt ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
              {errors.lengthFt && <p className="mt-1 text-xs text-red-600">{errors.lengthFt}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Photo</label>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
              {PRESET_IMAGES.map(img => (
                <button key={img} type="button" onClick={() => { setSelectedImage(img); setUrlInput('') }}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${selectedImage === img && !urlInput ? 'border-blue-500' : 'border-gray-200'}`}>
                  <img src={img} alt="" className="h-full w-full object-cover" onError={e => { (e.target as HTMLImageElement).src = FALLBACK }} />
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input type="url" value={urlInput} onChange={e => { setUrlInput(e.target.value); setSelectedImage('') }}
                placeholder="Or paste custom image URL"
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200" />
              <button type="button" onClick={() => { setUrlInput(''); setSelectedImage(PRESET_IMAGES[0]) }}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">Clear</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description *</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3}
              placeholder="Describe your RV"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${errors.description ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-gray-200'}`} />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Live Preview</p>
            <div className="flex gap-4">
              <img src={previewImage} alt="Preview" className="h-24 w-32 shrink-0 rounded-lg object-cover"
                onError={e => { (e.target as HTMLImageElement).src = FALLBACK }} />
              <div className="min-w-0">
                <p className="truncate font-bold text-gray-900">{form.title.trim() || 'Your Title'}</p>
                <p className="text-sm text-gray-500">{form.category} · Sleeps {form.sleeps || '-'} · {(form.lengthFt || '-') + ' ft'}</p>
                <p className="text-sm text-gray-500">{form.location.trim() || '-'}, {form.state.trim() || '-'}</p>
                <p className="mt-1 font-bold text-gray-900">${form.pricePerNight || '-'} /night</p>
              </div>
            </div>
          </div>
          <button type="submit"
            className="w-full rounded-full bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">
            Add Listing
          </button>
        </form>
      </div>
    </div>
  )
}

