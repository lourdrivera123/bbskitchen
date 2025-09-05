import ImageSlider from "./Components/image-slider";
 
function DishSlider() {
    return (
      <div style={{ height: '100vh', overflow: 'hidden' }}>
        <ImageSlider />
      </div>
    )
}

export default function Home() {
  return (
    <div className="w-full h-screen">
      <DishSlider />
    </div>
  );
}
