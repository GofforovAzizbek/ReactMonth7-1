const exampleCode = `const store = configureStore({
  reducer: { shoppingList: shoppingReducer }
})

const shoppingSlice = createSlice({
  name: 'shoppingList',
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload)
    }
  }
})

dispatch(addItem({ id: 1, name: 'Olma' }))
const items = useSelector((state) => state.shoppingList)`

const concepts = [
  {
    title: 'Redux nima?',
    text: 'Redux bu ilova ichidagi umumiy state saqlanadigan markaziy joy. Hamma komponentlar kerakli ma\'lumotni shu yerdan oladi.',
  },
  {
    title: 'Nega ishlatiladi?',
    text: 'Komponentlar ko\'payganda state tarqoq bo\'lib ketadi. Redux ma\'lumot oqimini tartibli, tushunarli va boshqariladigan qiladi.',
  },
  {
    title: 'Qaysi muammoni hal qiladi?',
    text: 'Prop drilling, takroriy state va chalkash yangilanishlar muammosini kamaytiradi. Bitta manba bo\'lgani uchun xatoni topish ham osonlashadi.',
  },
]

const terms = [
  ['store', 'Butun ilovaning state ombori.'],
  ['slice', 'State\'ning bitta bo\'lagi va unga tegishli action/reducerlar.'],
  ['reducer', 'State qanday o\'zgarishini yozadigan funksiya.'],
  ['action', 'Nima sodir bo\'lganini bildiradigan obyekt.'],
  ['dispatch', 'Actionni store\'ga yuborish usuli.'],
  ['useSelector', 'Storedan kerakli state ni olish hooki.'],
]

function ReduxGuide() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/85 p-6 shadow-[0_25px_90px_-60px_rgba(15,23,42,0.65)] backdrop-blur xl:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Redux Toolkit qisqacha
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">
            Redux ni tez tushunish uchun amaliy izoh
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-500">
          Redux Toolkit Redux bilan ishlashni ancha soddalashtiradi: kamroq kod, aniq struktura va state boshqaruvi.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {concepts.map((concept) => (
          <article key={concept.title} className="rounded-3xl bg-slate-50 p-5">
            <h3 className="text-lg font-semibold text-slate-900">{concept.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{concept.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl bg-slate-950 p-5 text-slate-50">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">
            Kichik misol
          </p>
          <pre className="mt-4 overflow-x-auto text-sm leading-6 text-slate-200">
            <code>{exampleCode}</code>
          </pre>
        </div>

        <div className="grid gap-3">
          {terms.map(([term, meaning]) => (
            <div key={term} className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-900">{term}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReduxGuide
