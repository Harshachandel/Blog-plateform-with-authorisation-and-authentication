// const arr = JSON.parse(localStorage.getItem('bloglist')) || [] //Globally access now if condition mai bhi access kar sakte hai 
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];

const userBlog = JSON.parse(localStorage.getItem("userBlog")) || [];  
const Userid = currentUser.id;
console.log("currentUser.sign_name",currentUser.sign_name)
document.querySelector('#username').innerHTML = currentUser.sign_name


///////// login 

document.querySelector('#logOut_btn').addEventListener('click',()=>{
    
    localStorage.removeItem("currentUser")
    /// Debugging check
      console.log("After logout:", localStorage.getItem("currentUser")); // null aana chahiye

      alert("You have been logged out!");

    console.log("currentUser",currentUser)
    window.location.href = "Home.html";

})

    // console.log("currentUser.id",currentUser.id)

document.querySelector('#blog').addEventListener('submit',(e)=>{

    e.preventDefault()

    

    const userBlog = JSON.parse(localStorage.getItem("userBlog")) || []; 
    // console.log("currentUser.id",currentUser.id)

    const id = Date.now();
    const newBlog = {
        Userid,
        id,
        title : recipe_name.value,
        recipe_url :  recipe_url.value,
        description : description.value,
        dropdown : dropdown.value
    }
    userBlog.push(newBlog)

    // localStorage.setItem('bloglist',JSON.stringify(arr))
    localStorage.setItem("userBlog", JSON.stringify(userBlog));  

    document.querySelector('#blog').reset()
    view_details()

})

if(userBlog==null||userBlog.length===0){

    let html = ""

    html +=
    `<div class="blog-card p-2 mb-2">
        <div class="p-2">
          <h3 class="text-center">Blog Not Uploded</h3>
          
        </div>
      </div>
    `
    document.querySelector('#NoBlog').innerHTML  = html
    document.querySelector('#NoBlog').style.display = "block";

}else{
    view_details()
}


//Searching 

var searchInput = ""

document.querySelector('#searchInput').addEventListener('input',(e)=>{
    searchInput = e.target.value
    view_details()
})

// //Sorting A-Z or Z-A

// var sortSelect = ""

// document.querySelector('#sortSelect').addEventListener('change',(e)=>{
//     sortSelect = e.target.value
//     view_details()
// })


// // Filtering Cuisine 

var filterSelect = ""

document.querySelector('#filterCategory').addEventListener('change',(e)=>{
    filterSelect = e.target.value
    view_details()
})

    
function view_details(){
   
    const userBlog = JSON.parse(localStorage.getItem("userBlog")) || []; 
    document.querySelector('#NoBlog').style.display = "none";

    
    // .sort((a,b)=>{
    //     if(sortSelect == "asc"){
    //         return a.dropdown.localeCompare(b.dropdown)
    //     }else if(sortSelect == "desc"){
    //         return b.dropdown.localeCompare(a.dropdown)
    //     }
    // })


    let html = ""

    const filterData = userBlog.filter((ele)=>{
        return ele.Userid === currentUser.id
    }).filter((ele)=>{
        return ele.title.toLowerCase().includes((searchInput || "").toLowerCase())
    }).filter((ele)=>{
        return filterSelect === "" || ele.dropdown.includes(filterSelect)
    })

    console.log("filterData",filterData)

    filterData.forEach((ele)=>{
        html += 
        
        `
        <div class="blog-card p-3">
        <span class="badge">${ele.dropdown}</span>
        <img src="${ele.recipe_url}" alt="Italian Food">
        <div class="p-2">
          <h3>${ele.title}</h3>
          <p>${ele.description}</p>
          <div class="actions">
            <button class="btn btn-update" onclick="edit(${ele.id})">Update</button>
            <button class="btn btn-delete" onclick="trans(${ele.id})">Delete</button>
          </div>
        </div>
      </div>

        `
    })

    document.querySelector('#blog_posts').innerHTML  = html
}

view_details()      

function trans(id){

    const userBlog = JSON.parse(localStorage.getItem("userBlog")) || []; 
    console.log("userBlog.id : ",userBlog.id)
    console.log("id : ",id)
    if(confirm("Do you want to delete this blog recipe")){
        const filterData = userBlog.filter((ele)=>{
            return ele.id !== id
        })

        // localStorage.setItem('bloglist',JSON.stringify(filterData))
        localStorage.setItem("userBlog", JSON.stringify(filterData)); 
        view_details()
        
    }
    location.reload()
}


function edit(id){

    const userBlog = JSON.parse(localStorage.getItem("userBlog")) || []; 
 
    document.querySelector('#submit_btn').style.display = "none"
    document.querySelector('#update_btn').style.display = "block"

    const single_blog = userBlog.find((ele)=>{
        return ele.id === id 
    })

    title = document.querySelector('#recipe_name')  
    recipe_url = document.querySelector('#recipe_url')
    description = document.querySelector('#description')
    dropdown = document.querySelector('#dropdown')

    title.value = single_blog.title
    recipe_url.value = single_blog.recipe_url
    description.value = single_blog.description
    dropdown.value = single_blog.dropdown

    view_details()

    document.querySelector('#update_btn').addEventListener('click',(e)=>{
        e.preventDefault();

        const updatedBlog = {
            Userid,
            id,
            title : title.value,
            recipe_url : recipe_url.value,
            description : description.value,
            dropdown : dropdown.value
        }

        const index = userBlog.findIndex((ele)=>{
            return ele.id === id 
        })

        // alert(index)
        alert("Your blog is updated !")
        userBlog[index] = updatedBlog
        localStorage.setItem("userBlog", JSON.stringify(userBlog));  

        view_details()
        location.reload()
        document.querySelector('#blog').reset()

    })

}

