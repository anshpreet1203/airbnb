"use client";
import React, { useCallback, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import Button from "../Button";

interface ModalProps {
  isOpen?: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title?: string;
  body?: React.ReactElement;
  footer?: React.ReactElement;
  actionLabel?: string;
  disabled?: boolean;
  secondaryAction?: () => void;
  secondaryActionLabel?: string;
}
const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  body,
  footer,
  secondaryAction,
  secondaryActionLabel,
  actionLabel,
  disabled,
  onClose,
  onSubmit,
}) => {
  const [showModal, setShowModal] = useState(isOpen);
  useEffect(() => {
    setShowModal(isOpen);
  }, [isOpen]);

  const handleClose = useCallback(() => {
    if (disabled) {
      return;
    }

    setShowModal(false);
    setTimeout(() => {
      onClose();
    }, 300);
  }, [disabled, onClose]);

  const handleSubmit = useCallback(() => {
    if (disabled) {
      return;
    }

    onSubmit();
  }, [onSubmit, disabled]);

  const handleSecondaryAction = useCallback(() => {
    if (disabled || !secondaryAction) {
      return;
    }

    secondaryAction();
  }, [disabled, secondaryAction]);

  if (!isOpen) return null;

  return (
    <div className="flex items-center justify-center overflow-x-hidden overflow-y-auto fixed inset-0 z-500 outline-none focus:outline-none bg-neutral-800/70">
      <div className="realtive w-full md:w-4/6 lg:w-4/12 my-6 mx-auto h-full lg:h-auto md:h-auto">
        <div
          className={`transform transition-all duration-200 h-full ${
            showModal ? "translate-y-0" : "translate-y-full"
          } ${showModal ? "opacity-100" : "opacity-0"}`}
        >
          <div className="translate h-full lg:h-auto md:h-auto border-0 rounded-lg shaodw-lg relative flex flex-col  w-full bg-white outline-none focus:outline-none">
            <div className="flex items-center p-6 rounded-t justify-center relative borber-b-[1px]">
              <button className="p-1 border-0 hover:opacity-70 transition absolute left-9">
                <IoMdClose size={18} onClick={handleClose} />
              </button>
              <div className="text-lg font-semibold">{title}</div>
            </div>

            <div className="relative p-6 flex-auto">{body}</div>

            <div className="flex flex-col gap-2 p-6">
              <div className="flex flex-row items-center gap-4 w-full">
                {secondaryAction && secondaryActionLabel && (
                  <Button
                    disabled={disabled}
                    label={secondaryActionLabel}
                    onClick={handleSecondaryAction}
                  />
                )}

                <Button
                  disabled={disabled}
                  label={actionLabel || ""}
                  onClick={handleSubmit}
                />
              </div>
              <div>{footer}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
