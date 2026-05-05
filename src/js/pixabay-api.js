import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '55604014-8dd2845cb4f0c2c876bab87c6';

export const PER_PAGE = 15;

export async function getImagesByQuery(query, page) {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: PER_PAGE,
    },
  });

  return response.data;
}
