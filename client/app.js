const form = document.querySelector('#post')
const search = document.querySelector('#search')
const list = document.querySelector('#list')
const message = document.querySelector('#message')
const cancel = document.querySelector('#cancel')
const heading = document.querySelector('#heading')
let editing = null
let version = 0

async function api(path = '', method = 'GET', body) {
  const options = { method }
  if (body) {
    options.headers = { 'Content-Type': 'application/json' }
    options.body = JSON.stringify(body)
  }
  const res = await fetch('/api/items' + path, options)
  if (res.status === 204) return
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

function element(tag, text) {
  const el = document.createElement(tag)
  el.textContent = text
  return el
}

function resetForm() {
  editing = null
  form.reset()
  cancel.hidden = true
  heading.textContent = 'Post a notice'
}

async function editItem(id) {
  message.textContent = ''
  try {
    const item = await api('/' + id)
    editing = id
    for (const key of ['type', 'title', 'place', 'contact']) {
      form.elements[key].value = item[key]
    }
    cancel.hidden = false
    heading.textContent = 'Edit notice'
    form.elements.title.focus()
  } catch (err) { message.textContent = err.message }
}

async function removeItem(item) {
  if (!confirm('Remove ' + item.title + '?')) return
  try {
    await api('/' + item.id, 'DELETE')
    if (editing === item.id) resetForm()
    await load()
  } catch (err) { message.textContent = err.message }
}

function card(item) {
  const row = document.createElement('article')
  const info = document.createElement('div')
  const badge = element('small', item.type.toUpperCase())
  badge.className = item.type
  info.append(badge, element('h3', item.title), element('p', item.place + ' · ' + item.contact))
  const edit = element('button', 'Edit')
  const remove = element('button', 'Delete')
  edit.onclick = () => editItem(item.id)
  remove.onclick = () => removeItem(item)
  row.append(info, edit, remove)
  return row
}

async function load() {
  const request = ++version
  message.textContent = ''
  try {
    const items = await api('?search=' + encodeURIComponent(search.value.trim()))
    if (request !== version) return
    list.replaceChildren(...items.map(card))
    if (!items.length) list.textContent = 'No notices found.'
  } catch (err) {
    if (request === version) message.textContent = err.message
  }
}

form.onsubmit = async event => {
  event.preventDefault()
  const save = form.querySelector('button')
  save.disabled = true
  try {
    const body = Object.fromEntries(new FormData(form))
    if (editing === null) await api('', 'POST', body)
    else await api('/' + editing, 'PUT', body)
    resetForm()
    search.value = ''
    await load()
  } catch (err) {
    message.textContent = err.message
    message.scrollIntoView({block:'center'})
  } finally { save.disabled = false }
}
cancel.onclick = resetForm
search.oninput = load
document.querySelector('#refresh').onclick = load
load()