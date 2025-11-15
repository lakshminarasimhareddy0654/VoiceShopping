const KEY = "shopping_list_data"

export function loadListLocal() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch (err) {
    return []
  }
}

export function saveListLocal(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
  return list
}

export function addItemLocal(currentList, item) {
  const index = currentList.findIndex(
    (i) => i.name.toLowerCase() === item.name.toLowerCase()
  )

  if (index >= 0) {
    currentList[index].qty += item.qty
  } else {
    currentList.push({ name: item.name, qty: item.qty })
  }

  return saveListLocal(currentList)
}

export function removeItemLocal(currentList, name) {
  const newList = currentList.filter(
    (i) => i.name.toLowerCase() !== name.toLowerCase()
  )

  return saveListLocal(newList)
}
