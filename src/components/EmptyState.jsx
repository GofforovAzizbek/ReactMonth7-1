function EmptyState() {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-500">
        Bozorlik ro'yxati
      </p>
      <h3 className="mt-4 text-3xl font-semibold text-slate-900">
        Hozircha ro'yxat bo'sh
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
        Birinchi mahsulotni qo'shing. Kerakli narsalarni yozib boring va xarid qilinganlarini belgilab boring.
      </p>
    </div>
  )
}

export default EmptyState
