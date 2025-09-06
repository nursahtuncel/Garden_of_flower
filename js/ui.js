const uiElements = {
    menuList: document.querySelector("#menu-list"),
    categoryButtons: document.querySelectorAll("#category-buttons"),
    detailContainer: document.getElementById("detail-container"),


};  
const renderMenuCard = (data) => {
 uiElements.menuList.innerHTML=data.map(
    (item) =>       

    {
        return`      <div class="col-md-6 col-lg-4 mb-4">
            <a href="./detail.html?id=${item.id}" class="card menu-card text-decoration-none">
              
              <div class="position-relative">
                <img
                  src="${item.img}"
                  class="card-img-top"
                  alt="menu-image"
                />
                <span
                  class="badge bg-success position-absolute top-0 start-0 m-3 px-3 py-2 text-capitalize menu-card-badge"
                  > ${item.category}</span
                >
                <span
                  class="badge bg-white text-success fw-bold position-absolute top-0 end-0 m-3 px-3 py-2 menu-card-price"
                  >${item.price.toFixed(2)}</span
                >
              </div>
             
              <div class="card-body">
                <h5 class="card-title fw-bold text-success mb-2">Title</h5>
              </div>
            </a>
          </div>
      `

    }                    
 ).join("")
}
const renderDetailCard = (product) => {
    const productContainer = document.getElementById("detail-container");
    
    const breadcrumb = product.category;
    productContainer.innerHTML=`
      <section class="container  shadow" style="max-width: 1100px">
       
          <div
            class="d-flex align-items-center justify-content-between  gap-2 py-3 px-2"
          >
            <a href="/" class="text-success fs-4"
              ><i class="bi bi-house-fill"></i
            ></a>
  
            <div class="detail-breadcrumb ms-2">
              <span class="text-muted">detail /</span>
              <span class="text-muted">${breadcrumb} / </span>
              <span>${product.title}</span>
            </div>
          </div>
  
        
          <div class="row p-5 g-5 align-items-center">
            <div class="col-12 col-md-5 mb-4">
              <img
                src="${product.img}"
                alt="detail-image"
                class="img-fluid rounded-4 w-100 shadow detail-img"
              />
            </div>
            <div class="col-12 col-md-7 mb-4">
              <h2 class="fw-bold text-success mb-3">${product.title}</h2>
  
              <div class="mb-3">
                <span
                  class="badge bg-warning text-dark fs-6 px-3 py-2 text-capitalize me-2"
                  >${product.category}</span
                >
                <span
                  class="badge bg-light text-success fs-6 px-3 py-2 text-capitalize"
                  >Price: ${product.price.toFixed(2)}</span
                >
              </div>
  
              <p class="lead text-muted mb-4">
                ${product.desc}
              </p>
  
              <button class="btn btn-success shadow px-4 py-2 fw-semibold">
                Order Now
              </button>
            </div>
          </div>
        </section> 
      `
      }
      const renderNotFountPage = () => {
        uiElements.detailContainer.innerHTML = `
        <section class="container my-5" style="max-width:800px">
      
        <div class="text-center">
        
        <img src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png" class="img-fluid mb-4" />
      
        <h2 class="text-danger fw-bold fs-1">Product not founded !</h2>
      
        <p class="text-muted mb-4 lead" >The product you are looking is not available !</p>
      
        <a href='/index.html' class="btn btn-danger px-3 py-2 shadow fw-bold">Go to home page</a>
        </div>
        
        </section>`;
      };
      const renderLoader = () => {
        uiElements.menuList.innerHTML = `<div class="d-flex justify-content-center align-items-center w-100 py-5">
        <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      </div>`;
      };

 export {uiElements,renderMenuCard,renderDetailCard,renderNotFountPage,renderLoader}