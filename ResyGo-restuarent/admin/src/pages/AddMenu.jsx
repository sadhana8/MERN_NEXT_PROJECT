import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App";
import uploadImg from "../assets/upload.jpg";

const AddMenu = ({ token }) => {
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });

  const [image, setImage] = useState(null);          // FILE upload
  const [imageUrl, setImageUrl] = useState("");      // URL upload
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!data.name || !data.category || !data.price || (!image && !imageUrl.trim())) {
    toast.error("Please fill all required fields including an image");
    return;
  }

  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);
  formData.append("category", data.category);
  formData.append("price", data.price);

  if (image) {
    formData.append("image", image);
  } else {
    formData.append("imageUrl", imageUrl);
  }

  try {
    setLoading(true);
    const res = await axios.post(`${backendUrl}/api/product/add`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    if (res.data.success) {
      toast.success("Menu added successfully!");
      setData({ name: "", description: "", category: "", price: "" });
      setImage(null);
      setImageUrl("");
    } else {
      toast.error("Failed to add menu");
    }
  } catch (error) {
    toast.error("Server Error");
    console.log(error.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="max-w-lg mx-auto mt-8 bg-white p-8 rounded-xl shadow-md">

      {/* Upload Box */}
      <label className="block text-gray-700 font-medium mb-2">Upload Image</label>

      <div className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer mb-6 overflow-hidden relative">

        {/* --- FILE input --- */}
        <input
          type="file"
          accept="image/*"
          className="absolute opacity-0 cursor-pointer w-full h-full"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setImageUrl(""); // clear URL if file chosen
          }}
        />

        {/* Preview: file > url > placeholder */}
        {image ? (
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt="Preview URL"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className=""><img src={uploadImg } alt="" />Upload</span>
        )}
      </div>

      
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Product Name */}
        <div>
          <label className="font-medium text-gray-700">Product Name</label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Enter product name"
            className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-medium text-gray-700">Product Description</label>
          <textarea
            name="description"
            value={data.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows="3"
            className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Category & Price */}
        <div className="flex items-center gap-4">
          <div className="w-1/2">
            <label className="font-medium text-gray-700">Product Category</label>
            <select
              name="category"
              value={data.category}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All</option>
              <option value="Spaghetti">Spaghetti</option>
              <option value="Pizza">Pizza</option>
              <option value="Rice">Rice</option>
              <option value="Noodles">Noodles</option>
              <option value="Chicken">Chicken</option>
              <option value="Drinks">Drinks</option>
            </select>
          </div>

          <div className="w-1/2">
            <label className="font-medium text-gray-700">Product Price</label>
            <input
              type="number"
              name="price"
              value={data.price}
              onChange={handleChange}
              placeholder="0"
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-md text-lg font-semibold"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Menu"}
        </button>

      </form>
    </div>
  );
};

export default AddMenu;
