"use client";

import { useEffect, useState } from "react";
import { AuthCard } from "@account-kit/react";

// Store global modal state
let modalOpen = false;
const listeners: Set<() => void> = new Set();

export function setModalOpen(open: boolean) {
  modalOpen = open;
  listeners.forEach(listener => listener());
}

export function useModalOpen() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(modalOpen);
    
    const listener = () => {
      setIsOpen(modalOpen);
    };
    
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return isOpen;
}

export function AuthModalContainer() {
  const [mounted, setMounted] = useState(false);
  const isOpen = useModalOpen();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <AuthCard />
      </div>
    </div>
  );
}
