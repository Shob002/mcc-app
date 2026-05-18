"use client";

import Image from "next/image";
import { useState } from "react";
import { api } from "~/trpc/react";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  image: "",
  description: "",
};

export default function ProductManager() {
  const utils = api.useUtils();

  const { data: products=[] } =
    api.product.getAll.useQuery();

  const createProduct =
    api.product.create.useMutation({
      onSuccess:()=>{
        utils.product.getAll.invalidate();
      },
    });

  const updateProduct =
    api.product.update.useMutation({
      onSuccess:()=>{
        utils.product.getAll.invalidate();
      },
    });

  const deleteProduct =
    api.product.delete.useMutation({
      onSuccess:()=>{
        utils.product.getAll.invalidate();
      },
    });

  const [form,setForm]=useState(emptyForm);

  const [editingId,setEditingId]=
    useState<string|null>(null);

  const submit=()=>{

    if(
      !form.name||
      !form.category||
      !form.description
    ){
      return;
    }

    if(editingId){

      updateProduct.mutate({
        id:editingId,
        ...form,
      });

    }else{

      createProduct.mutate(form);

    }

    setForm(emptyForm);
    setEditingId(null);
  };

  return (

<section className="grid gap-10 lg:grid-cols-[400px_1fr]">

<div className="rounded-3xl bg-white p-6 shadow">

<h2 className="font-black text-2xl">

{editingId ?
"Edit Product"
:
"Add Product"}

</h2>

<div className="mt-5 space-y-4">

<input
placeholder="Product"
value={form.name}
onChange={(e)=>
setForm({
...form,
name:e.target.value
})
}
className="w-full border rounded-xl p-3"
/>

<input
placeholder="Category"
value={form.category}
onChange={(e)=>
setForm({
...form,
category:e.target.value
})
}
className="w-full border rounded-xl p-3"
/>

<input
placeholder="Price"
value={form.price}
onChange={(e)=>
setForm({
...form,
price:e.target.value
})
}
className="w-full border rounded-xl p-3"
/>

<input
placeholder="Image URL"
value={form.image}
onChange={(e)=>
setForm({
...form,
image:e.target.value
})
}
className="w-full border rounded-xl p-3"
/>

<textarea
rows={5}
placeholder="Description"
value={form.description}
onChange={(e)=>
setForm({
...form,
description:e.target.value
})
}
className="w-full border rounded-xl p-3"
/>

<button
onClick={submit}
className="w-full bg-green-900 text-white rounded-xl p-3"
>

{editingId ?
"Update Product"
:
"Add Product"}

</button>

</div>

</div>

<div>

<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

{products.map((product)=>(

<div
key={product.id}
className="rounded-3xl bg-white p-4 shadow"
>

{product.image && (

<Image
src={product.image}
alt={product.name}
width={300}
height={200}
className="h-48 w-full object-contain"
/>

)}

<h3 className="font-bold mt-3">

{product.name}

</h3>

<p>{product.category}</p>

<div className="mt-3 flex gap-2">

<button
onClick={()=>{
setEditingId(product.id);

setForm({
name:product.name,
category:product.category,
price:product.price ?? "",
image:product.image ?? "",
description:product.description
})
}}
className="bg-blue-500 text-white px-3 py-1 rounded"
>

Edit

</button>

<button
onClick={()=>
deleteProduct.mutate({
id:product.id
})
}
className="bg-red-500 text-white px-3 py-1 rounded"
>

Delete

</button>

</div>

</div>

))}

</div>

</div>

</section>

);

}