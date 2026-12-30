function findRoutes(word) {
  return TOURS.filter(t => t.name.includes(word));
}
