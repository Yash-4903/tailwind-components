function HoverImage(){
    return(
        <div className="h-screen flex max-w-3xl mx-auto items-center">
        <div className="h-100 flex items-center justify-center rounded-2xl w-full bg-neutral-100 bg-[radial-gradient(var(--color-neutral-200)_1px,transparent_1px)] bg-size-[10px_10px] group"> 
            <div className="size-60 rounded-2xl border border-neutral-200 bg-neutral-100 bg-[radial-gradient(var(--color-neutral-300)_1px,transparent_1px)] bg-size-[10px_10px] shadow-2xl relative perspective-distant transition-transform duration-800 group-hover:bg-neutral-200 group-hover:border-neutral-300 ">
                <img src="https://images.unsplash.com/photo-1728577740843-5f29c7586afe?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Avatar" 
                className="h-full w-full object-cover rounded-2xl transform rotate-x-30 -rotate-y-30 rotate-z-30 translate-z-30. group-hover:rotate-x-0 group-hover:rotate-y-0 group-hover:rotate-z-0 scale-105 group-hover:scale-95 transition-transform duration-400 ease-in-out" />
            </div>
        </div>
        </div>
    )
}


export default HoverImage