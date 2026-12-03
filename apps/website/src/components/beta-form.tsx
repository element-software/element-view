"use client";

import { useState, type FormEvent } from "react";

type State = {
  kind: "idle" | "sending" | "success" | "error";
  message?: string;
};

const fieldDisabledClass = "disabled:cursor-not-allowed disabled:opacity-45";

export function BetaForm({ enabled }: { enabled: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || state.kind === "sending") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setState({ kind: "sending" });
    try {
      const response = await fetch("/api/beta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok)
        throw new Error(result.error ?? "The submission could not be sent.");
      form.reset();
      setState({
        kind: "success",
        message: "Thank you. Your beta interest has been recorded.",
      });
    } catch (error) {
      setState({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "The submission could not be sent.",
      });
    }
  }

  const disabled = !enabled || state.kind === "sending";
  return (
    <form
      aria-describedby="form-status"
      className="form-panel"
      onSubmit={submit}
    >
      {!enabled ? (
        <div className="form-alert" id="form-status" role="status">
          <strong>Registration is not collecting submissions yet.</strong>
          <br />A secure submission provider has not been configured. The fields
          below are disabled and nothing entered here is stored or sent.
        </div>
      ) : null}
      {enabled && state.message ? (
        <div
          className={`form-alert ${state.kind === "success" ? "form-success" : ""}`}
          id="form-status"
          role={state.kind === "error" ? "alert" : "status"}
        >
          {state.message}
        </div>
      ) : null}
      <div className="form-grid form-grid-cols mt-6">
        <div className="form-field sm:col-span-2">
          <label htmlFor="email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="email"
            className={fieldDisabledClass}
            disabled={disabled}
            id="email"
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </div>
        <div className="form-field">
          <label htmlFor="manufacturer">
            NVR manufacturer <span aria-hidden="true">*</span>
          </label>
          <select
            className={fieldDisabledClass}
            disabled={disabled}
            id="manufacturer"
            name="manufacturer"
            required
          >
            <option value="">Select one</option>
            <option>Hikvision</option>
            <option>ANNKE</option>
            <option>HiLook</option>
            <option>Dahua</option>
            <option>Reolink</option>
            <option>Uniview</option>
            <option>Amcrest</option>
            <option>Other / unsure</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="model">
            NVR model <span aria-hidden="true">*</span>
          </label>
          <input
            className={fieldDisabledClass}
            disabled={disabled}
            id="model"
            maxLength={100}
            name="model"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="platform">
            Mobile platform <span aria-hidden="true">*</span>
          </label>
          <select
            className={fieldDisabledClass}
            disabled={disabled}
            id="platform"
            name="platform"
            required
          >
            <option value="">Select one</option>
            <option>iOS</option>
            <option>Android</option>
            <option>Both</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="currentApp">
            Current CCTV application <span aria-hidden="true">*</span>
          </label>
          <input
            className={fieldDisabledClass}
            disabled={disabled}
            id="currentApp"
            maxLength={100}
            name="currentApp"
            required
          />
        </div>
        <div className="form-field sm:col-span-2">
          <label htmlFor="reason">
            Why do you want an alternative? <span aria-hidden="true">*</span>
          </label>
          <textarea
            className={fieldDisabledClass}
            disabled={disabled}
            id="reason"
            maxLength={1500}
            name="reason"
            required
          />
          <span className="form-help">
            Please do not include passwords, IP addresses or other camera
            credentials.
          </span>
        </div>
        <div className="form-field sm:col-span-2">
          <label htmlFor="feedback">
            Additional feedback{" "}
            <span className="text-zinc-600">(optional)</span>
          </label>
          <textarea
            className={fieldDisabledClass}
            disabled={disabled}
            id="feedback"
            maxLength={1500}
            name="feedback"
          />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            disabled={disabled}
            id="website"
            name="website"
            tabIndex={-1}
          />
        </div>
        <div className="checkbox-field sm:col-span-2">
          <input
            disabled={disabled}
            id="consent"
            name="consent"
            required
            type="checkbox"
            value="yes"
          />
          <label htmlFor="consent">
            I consent to Element View using these details to assess beta
            compatibility and contact me about beta participation. I understand
            I can withdraw this consent. <span aria-hidden="true">*</span>
          </label>
        </div>
      </div>
      <button
        className="button button-primary mt-6 disabled:cursor-not-allowed disabled:opacity-45"
        disabled={disabled}
        type="submit"
      >
        {state.kind === "sending"
          ? "Sending…"
          : enabled
            ? "Register interest"
            : "Submissions unavailable"}
      </button>
    </form>
  );
}
