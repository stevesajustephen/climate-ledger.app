// components/Modal.tsx
type ModalProps = {
  children: React.ReactNode;
  onClose: () => void;
};

export default function Modal({ children, onClose }: ModalProps) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.5)", // semi-transparent backdrop
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "16px",
      }}
      onClick={onClose} // close modal on clicking outside
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "10px",
          padding: "24px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          maxWidth: "500px",
          width: "100%",
        }}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {children}
      </div>
    </div>
  );
}
