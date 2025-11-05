import {useEffect, useState} from "react";
import {ConfirmModal} from "@components/shared/ConfirmModal";
import type {DeleteConfirmViewModal} from "../../../viewmodel/common/delete-confirm.viewmodal.ts";


export function DeleteConfirmModal({show, onClose, onConfirm, messages}: DeleteConfirmViewModal) {
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const state = error ? "error" : success ? "success" : "pending";

    useEffect(() => {
        if (!show) {
            setSuccess(false);
            setError(false);
            setConfirmLoading(false);
        }
    }, [show]);

    const onOk = () => {
        setConfirmLoading(true);
        Promise.resolve()
            .then(() => {
                onConfirm(); // delete logic from parent
                setConfirmLoading(false);
            })
            .catch(() => {
                setConfirmLoading(false);
            });
    };

    return (
        <ConfirmModal
            show={show}
            onClose={onClose}
            onOk={onOk}
            confirmLoading={confirmLoading}
            state={state}
            messages={messages}
        />
    );
}
