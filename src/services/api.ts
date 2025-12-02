import axios from 'axios';
import users from '../data/Users.json';
import type { User } from '../types/Auth';

const apiURL = 'https://fakestoreapi.com/products';

export default {
  getProducts: () => {
    return axios.get(apiURL);
  },

  login: (user: User): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const success = users.some(
          (u) => u.name === user?.name && u.password === user?.password,
        );

        resolve(success);
      }, 1000);
    });
  },
};
