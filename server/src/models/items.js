const items = [];
let nextId = 1;

export function findItems(search = "") {
    const query = search.trim().toLowerCase();

    return items.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.place.toLowerCase().includes(query)
    );
}

export function findItem(id) {
    return items.find(item => item.id === id);
}

export function addItem(data) {
    const item = {
        id: nextId++,
        title: data.title,
        place: data.place,
        type: data.type,
        contact: data.contact
    };

    items.push(item);
    return item;
}

export function updateItem(id, data) {
    const item = findItem(id);

    if (!item) return null;

    item.title = data.title;
    item.place = data.place;
    item.type = data.type;
    item.contact = data.contact;

    return item;
}

export function removeItem(id) {
    const index = items.findIndex(item => item.id === id);

    if (index === -1) return false;

    items.splice(index, 1);
    return true;
}