/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 * @returns {Promise}
 * @param {object} options
 */
//import axios from 'axios';
function fetchModel(url, options={}) {
 
  return fetch("http://localhost:8081" + url,{
    ...options,
    credentials: "include"
  })
    .then(response => {
     
      if (!response.ok) {
        return response.json().then(err =>{
          throw new Error(`Lỗi HTTP! Trạng thái: ${response.status}`);
        });
      }
      return response.json();
    })
    .catch(error => {
      console.error("Lỗi khi gọi API bằng fetch:", error);
      throw error;
    });
}

export default fetchModel;