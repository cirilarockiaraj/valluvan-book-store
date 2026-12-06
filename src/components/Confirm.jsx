import React, { createContext, useContext, useState } from "react";
import './Confirm.css'

const ConfirmContext = createContext(null);

export const ConfirmProvider = ({ children }) => {
  const [dialog, setDialog] = useState({
    isOpen: false,
    message: "",
    resolve: null,
  });

  const confirm = (message) => {
    return new Promise((resolve) => {
      setDialog({
        isOpen: true,
        message,
        resolve,
      });
    });
  };

  const handleClose = (choice) => {
    dialog.resolve?.(choice);

    setDialog({
      isOpen: false,
      message: "",
      resolve: null,
    });
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      {dialog.isOpen && (
        <div className="modal-backdrop">
          <div
            className="modal-box"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
          >
            <div className="modal-icon">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>

            <h3 id="confirm-title">Confirmation</h3>
            <p id="confirm-message">{dialog.message}</p>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => handleClose(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-btn"
                onClick={() => handleClose(true)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);

  if (!context) {
    throw new Error(
      "useConfirm must be used inside ConfirmProvider"
    );
  }

  return context;
};