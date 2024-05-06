export function formatString(input) {
  const words = input.toLowerCase().split(' ');

  const formattedWords = words.map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1);
  });

  return formattedWords.join(' ');
}
