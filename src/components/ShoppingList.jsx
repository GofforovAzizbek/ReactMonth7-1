import EmptyState from './EmptyState'
import ShoppingItem from './ShoppingItem'

function ShoppingList({ items, onSave, onDelete, onToggle }) {
  if (!items.length) {
    return <EmptyState />
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <ShoppingItem
          key={item.id}
          item={item}
          onSave={onSave}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}

export default ShoppingList
