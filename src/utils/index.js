import toast from "react-hot-toast"

const getAllFavorites = () => {
    if (typeof window === "undefined") return []
    const all = localStorage.getItem('favorites')

    if(all) {
        const favorites = JSON.parse(all)
        console.log(favorites)
        return favorites
    } else {
        console.log([])
        return []
    }
}


const addFavorite = coffee => {
    if (typeof window === "undefined") return
    
   const favorites = getAllFavorites()
   const isExist = favorites.find(item => item.id == coffee.id)
   if(isExist) return toast.error('Coffee Already Exist!');
   console.log(favorites)
   favorites.push(coffee)
   localStorage.setItem('favorites',JSON.stringify(favorites))
   toast.success('Successfully Added');
}

const removeFavorite = id => {
    const favorites = getAllFavorites()
    const remaining = favorites.filter(coffee => coffee.id != id) 
    localStorage.setItem('favorites',JSON.stringify(remaining))
   toast.success('Successfully Removed!');

}


export {addFavorite,getAllFavorites,removeFavorite}