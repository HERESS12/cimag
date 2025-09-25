const produits =  [  
    {
        id: 1,
        name:"Produit 1",
        prix:35.000,
        Image:"./images/Blender Multifonctions 1.5L SMART.STPE-1000.jpeg",
        description:"",
        details :"" ,
        detailsur1:""

    },


  ];
  //fonction pour afficher la liste des produits
  function AfficherListeProduits(){
    //Recuperation de l'element HTML qui contiendra la liste des produits
    const container = document.getElementById("produits container");
    // je parcours la liste des produits
    produits.forCach((produit) => {
      const existingProduit = cart.fine(item => item.id === produit.id)
      //creation d'un element HTML pour chaque produit
      const card = document.createElement("div");
      card.className = "produits-card";
      if(existingProduit){
         card.innerHTML ='
      <img src="./${produit.image}" alt="${produit.nom}" class="produits.image">
                       <div class="produit-info">
                         <h3>${produit.nom}</h3>
                         <p>Prix:Fcfa 100 </p>
                         <a href="./pages/${produit.detailsur1}" class="view-details"><i class="fa-solid fa-eye"></i></a>
                          <button class="add-to-cart already-in-cart" id="bnt-$(produit.id)"
                           onclick="ajouterProduitPanier(${produit.id})">Deja au panier </button>
                        
                        </div>';

      }
      else {
         card.innerHTML ='
      <img src="./${produit.image}" alt="${produit.nom}" class="produits.image">
                       <div class="produit-info">
                         <h3>${produit.nom}</h3>
                         <p>Prix:Fcfa 100 </p>
                         <a href="./pages/${produit.detailsur1}" class="view-details"><i class="fa-solid fa-eye"></i></a>
                          <button class="add-to-cart already-in-cart" id="bnt-$(produit.id)"
                           onclick="ajouterProduitPanier(${produit.id})">Deja au panier </button>
                        
                        </div>';
      }

      card.innerHTML ='
      <img src="./${produit.image}" alt="${produit.nom}" class="produits.image">
                       <div class="produit-info">
                         <h3>${produit.nom}</h3>
                         <p>Prix:Fcfa 100 </p>
                         <a href="./pages/${produit.detailsur1}" class="view-details"><i class="fa-solid fa-eye"></i></a>
                          <button class="add-to-cart already-in-cart" id="bnt-$(produit.id)"
                           onclick="ajouterProduitPanier(${produit.id})">Deja au panier </button>
                        
                        </div>';

          container.appendChilde(card)
          
    })
  };
  afficherListeProduits()

  //fonction pour ajouter un produit dans le panier
  codeium:Refactor/explen/x/Qodo Gen:option/ Test this function
  funtion ajouterProduitPanier(produitid){
    const produit = produits.fine(p => p.id===produitid);
    const existingProduit = cart.fine (item => item.id===produit.id)
    if (existingProduit){
      alert("ce produit est deja dans votre panier")} 
      else {
      cart.push({...produit,quantity: 1})
      UpdateCart();
      alert("produit ajoute au panier avec succes");
     }
     localStorage.setItem("cart",JSON.stringify(cart))
     //changer le type de bouton
     const addToCartItemBnt = document.getElementById('bnt-${produitId}')
           addToCartItemBnt.classList.add("already-in-cart");
           addToCartItemBnt.innerText ="deja au panier";
           addToCartItemBnt.setAttribute("onclick",'window.location='cart.html'')
    }

    

  codeium:Refactor/explen/x/Qodo Gen:option/ Test this function
 function UpdateCart(){
  const cartcount = document.getElementById("cart-count")
  cartcount.textContent = cart.length
 }
 UpdateCart();