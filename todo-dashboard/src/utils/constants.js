export const PRIORITIES = ['Low', 'Medium', 'High']

export const DEFAULT_CATEGORIES = ['Études', 'Projet', 'Personnel']

const CATEGORY_COLORS = ['#F4A261', '#A7D8C9', '#BFD3F2', '#E7C6E8', '#F6DC8B']

// Une même catégorie obtient toujours la même couleur
export function getCategoryColor(category) {
  const sum = [...category].reduce((total, letter) => total + letter.charCodeAt(0), 0)
  return CATEGORY_COLORS[sum % CATEGORY_COLORS.length]
}