function findRoutes(word) {
  return TOURS.filter(t => t.name.toLowerCase().includes(word.toLowerCase()));
}
