import Parse from 'parse';

const { VITE_PARSE_APP_ID: appId, VITE_PARSE_JS_KEY: key, VITE_PARSE_SERVER_URL: serverURL } = import.meta.env;
const configured = Boolean(appId && serverURL);

if (configured) {
  Parse.initialize(appId, key);
  Parse.serverURL = serverURL;
}

export function isConfigured() {
  return configured;
}

export async function loadLists() {
  const [items, classes] = await Promise.all([
    new Parse.Query('items').ascending('createdAt').find(),
    new Parse.Query('classes').ascending('createdAt').find()
  ]);
  return { items, classes };
}

export async function addItem(data, classObject, file) {
  const fields = { ...data };
  if (classObject) fields.classId = classObject;
  if (file) fields.image = await new Parse.File(file.name, file).save();
  return new Parse.Object('items').save(fields);
}

export function setItemHasBought(item, hasBought) {
  return item.save({ hasBought });
}
