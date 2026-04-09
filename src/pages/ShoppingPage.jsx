import { useEffect, useMemo, useState } from 'react'
import { Badge, Card } from 'flowbite-react'
import { useDispatch, useSelector } from 'react-redux'
import ShoppingForm from '../components/ShoppingForm'
import ShoppingList from '../components/ShoppingList'
import ShoppingSkeleton from '../components/ShoppingSkeleton'
import ReduxGuide from '../components/ReduxGuide'
import { addItem, deleteItem, toggleItem, updateItem } from '../redux/shoppingSlice'

function ShoppingPage() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.shoppingList)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 850)
    return () => window.clearTimeout(timeout)
  }, [])

  const summary = useMemo(() => {
    const purchased = items.filter((item) => item.status).length

    return {
      total: items.length,
      purchased,
      active: items.length - purchased,
    }
  }, [items])

  return (
    <main className="min-h-screen bg-[#f4f7fb] px-4 py-8 text-slate-900 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_80px_-50px_rgba(15,23,42,0.25)] xl:p-8">
            <Badge color="success" className="w-fit rounded-full bg-emerald-100 px-4 py-1 text-emerald-700">
              Shopping list
            </Badge>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Bozorlik ro'yxatini oddiy va tartibli boshqaring
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Mahsulot qo'shing, tahrirlang, o'chiring va xarid qilinganlarini belgilang.
              Barcha ma'lumot Redux Toolkit orqali boshqariladi va localStorage da saqlanadi.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Card className="rounded-[1.5rem] border border-slate-200 bg-slate-950 text-white shadow-none">
                <p className="text-sm text-slate-400">Jami mahsulot</p>
                <p className="mt-3 text-4xl font-semibold">{summary.total}</p>
              </Card>
              <Card className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 text-emerald-900 shadow-none">
                <p className="text-sm text-emerald-700">Olingan</p>
                <p className="mt-3 text-4xl font-semibold">{summary.purchased}</p>
              </Card>
              <Card className="rounded-[1.5rem] border border-amber-200 bg-amber-50 text-amber-900 shadow-none">
                <p className="text-sm text-amber-700">Qolgan</p>
                <p className="mt-3 text-4xl font-semibold">{summary.active}</p>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <ShoppingForm onSubmit={(values) => dispatch(addItem(values))} />

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_80px_-50px_rgba(15,23,42,0.2)]">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                Qanday ishlaydi
              </p>
              <div className="mt-4 space-y-3">
                {[
                  '1. Mahsulot nomi va miqdorini kiriting',
                  '2. Qo\'shish tugmasi orqali action yuboriladi',
                  '3. Ro\'yxat avtomatik yangilanadi va saqlanadi',
                ].map((text) => (
                  <div key={text} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_25px_80px_-50px_rgba(15,23,42,0.25)] sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
                Xaridlar paneli
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                CRUD amallari bilan boshqaruv
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              `useSelector` ro'yxatni o'qiydi, `dispatch` esa action yuboradi.
            </p>
          </div>

          {isLoading ? (
            <ShoppingSkeleton />
          ) : (
            <ShoppingList
              items={items}
              onSave={(payload) => dispatch(updateItem(payload))}
              onDelete={(id) => dispatch(deleteItem(id))}
              onToggle={(id) => dispatch(toggleItem(id))}
            />
          )}
        </section>

        <ReduxGuide />
      </div>
    </main>
  )
}

export default ShoppingPage
