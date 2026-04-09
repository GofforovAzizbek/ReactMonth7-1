import { useEffect, useState } from 'react'
import { Badge, Button, Card, TextInput } from 'flowbite-react'

function ShoppingItem({ item, onSave, onDelete, onToggle }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState({ name: item.name, quantity: item.quantity || '' })
  const [isVisible, setIsVisible] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsVisible(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const handleSave = () => {
    if (!draft.name.trim()) {
      return
    }

    onSave({ id: item.id, name: draft.name, quantity: draft.quantity })
    setIsEditing(false)
  }

  const handleDelete = () => {
    setIsRemoving(true)
    window.setTimeout(() => onDelete(item.id), 220)
  }

  const startEditing = () => {
    setDraft({ name: item.name, quantity: item.quantity || '' })
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setDraft({ name: item.name, quantity: item.quantity || '' })
    setIsEditing(false)
  }

  return (
    <Card
      className={[
        'shopping-card rounded-[1.5rem] border border-slate-200 bg-white transition-all duration-300',
        isVisible && !isRemoving ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        item.status ? 'ring-1 ring-emerald-200' : '',
      ].join(' ')}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <Badge color={item.status ? 'success' : 'warning'} className="w-fit rounded-full px-3 py-1">
              {item.status ? 'Olingan' : 'Kutilmoqda'}
            </Badge>
            {item.quantity ? (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                Miqdor: {item.quantity}
              </span>
            ) : null}
          </div>

          {isEditing ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput
                value={draft.name}
                onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
                placeholder="Mahsulot nomi"
              />
              <TextInput
                value={draft.quantity}
                onChange={(event) => setDraft((current) => ({ ...current, quantity: event.target.value }))}
                placeholder="Miqdor"
              />
            </div>
          ) : (
            <div>
              <h3
                className={[
                  'text-xl font-semibold text-slate-900 transition',
                  item.status ? 'text-slate-400 line-through' : '',
                ].join(' ')}
              >
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {item.status
                  ? "Xarid qilindi. Yana kerak bo'lsa qayta tahrirlashingiz mumkin."
                  : "Xarid qilinmagan mahsulot. Tayyor bo'lganda belgilab qo'ying."}
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[320px]">
          {isEditing ? (
            <>
              <Button onClick={handleSave} className="rounded-xl bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-300">
                Saqlash
              </Button>
              <Button color="light" onClick={cancelEditing} className="rounded-xl border border-slate-200">
                Bekor qilish
              </Button>
              <Button color={item.status ? 'warning' : 'success'} onClick={() => onToggle(item.id)} className="rounded-xl">
                {item.status ? 'Qaytarish' : 'Bajarildi'}
              </Button>
            </>
          ) : (
            <>
              <Button color="light" onClick={startEditing} className="rounded-xl border border-slate-200 hover:bg-slate-100">
                Tahrirlash
              </Button>
              <Button color="failure" onClick={handleDelete} className="rounded-xl bg-rose-500 hover:bg-rose-400 focus:ring-rose-200">
                O'chirish
              </Button>
              <Button color={item.status ? 'warning' : 'success'} onClick={() => onToggle(item.id)} className="rounded-xl">
                {item.status ? 'Qaytarish' : 'Bajarildi'}
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  )
}

export default ShoppingItem
