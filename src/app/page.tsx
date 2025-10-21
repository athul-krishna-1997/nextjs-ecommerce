import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div>
      <h1>This is Home Page</h1>
      <Image 
        src={'/donald.webp'}
        alt="sample image"
        width={300} height={300} 
      />
      <Image 
        src={'/obama.jpg'}
        alt="sample image"
        width={300} height={300} 
      />
      <Image 
        src={'/licensed-image.jpeg'}
        alt="sample image"
        width={300} height={300} 
      />
    </div>
  );
}