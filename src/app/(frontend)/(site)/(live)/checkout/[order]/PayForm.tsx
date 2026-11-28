"use client";

import { useEffect, useRef } from "react";
import "moyasar-payment-form/dist/moyasar.css";

/** Moyasar's hosted card form (mada, Visa, Mastercard, Apple Pay). Card details go straight to Moyasar, never to us. */
export function PayForm(props: { amount: number; description: string; publishableKey: string; callbackUrl: string; orderId: number }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    import("moyasar-payment-form").then((mod) => {
      if (cancelled || !el.current) return;
      const Moyasar = (mod as unknown as { default: { init: (c: object) => void } }).default ?? mod;
      el.current.innerHTML = "";
      Moyasar.init({
        element: el.current,
        amount: Math.round(props.amount * 100), // halalas
        currency: "SAR",
        description: props.description,
        publishable_api_key: props.publishableKey,
        callback_url: props.callbackUrl,
        methods: ["creditcard", "applepay", "stcpay"],
        supported_networks: ["mada", "visa", "mastercard"],
        metadata: { order_id: String(props.orderId) },
        language: "ar",
      });
    });
    return () => {
      cancelled = true;
    };
  }, [props.amount, props.description, props.publishableKey, props.callbackUrl, props.orderId]);
  return <div ref={el} className="mysr-form" dir="ltr" />;
}
