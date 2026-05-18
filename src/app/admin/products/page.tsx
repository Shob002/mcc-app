"use client";

import Image from "next/image";
import { api } from "~/trpc/react";

export default function ProductsPage(){

const {data:products=[]}
=
api.product.getAll.useQuery();

return(

<div className="p-10">

<h1 className="text-4xl font-black mb-8">

Products

</h1>

<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

{products.map((product)=>(

<div
key={product.id}
className="rounded-3xl shadow p-5"
>

<Image
src={product.image ?? "/placeholder.png"}
alt={product.name}
width={400}
height={250}
className="h-48 w-full object-contain"
/>

<h2 className="font-bold mt-4">

{product.name}

</h2>

<p>

{product.description}

</p>

</div>

))}

</div>

</div>

)

}