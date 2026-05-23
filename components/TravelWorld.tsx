// "use client";

// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, Float, Environment } from "@react-three/drei";

// const TravelWorld = () => {
//   return (
//     <div className="h-screen w-full">
//       <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        
//         {/* Light */}
//         <ambientLight intensity={1} />

//         {/* Controls (mouse rotate) */}
//         <OrbitControls
//           enableZoom={false}
//           enablePan={false}
//           autoRotate
//           autoRotateSpeed={1}
//         />

//         {/* Floating Objects */}
//         <Float speed={2} rotationIntensity={1} floatIntensity={2}>
//           <mesh position={[-2, 0, 0]}>
//             <sphereGeometry args={[0.8, 32, 32]} />
//             <meshStandardMaterial color="orange" />
//           </mesh>
//         </Float>

//         <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
//           <mesh position={[2, 0, 0]}>
//             <boxGeometry args={[1, 1, 1]} />
//             <meshStandardMaterial color="skyblue" />
//           </mesh>
//         </Float>

//         <Float speed={1} rotationIntensity={1} floatIntensity={3}>
//           <mesh position={[0, 1.5, -1]}>
//             <torusGeometry args={[0.7, 0.3, 16, 100]} />
//             <meshStandardMaterial color="hotpink" />
//           </mesh>
//         </Float>

//         {/* Environment Light */}
//         <Environment preset="city" />

//       </Canvas>
//     </div>
//   );
// };

// export default TravelWorld;