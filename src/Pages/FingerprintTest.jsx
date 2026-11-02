
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiCpu,
  FiRefreshCw,
  FiPower,
  FiCheckCircle,
  FiAlertCircle,
  FiActivity,
  FiShield,
  FiImage,
} from "react-icons/fi";

const FingerprintTest = () => {
  const apiRef = useRef(null);
  const handlersRef = useRef([]);

  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sampleCount, setSampleCount] = useState(0);
  const [quality, setQuality] = useState("Not available");
  const [status, setStatus] = useState("Ready to connect");
  const [error, setError] = useState("");
  const [fingerprintImage, setFingerprintImage] = useState("");
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((message, type = "info") => {
    setLogs((previous) =>
      [
        {
          id: `${Date.now()}-${Math.random()}`,
          message,
          type,
          time: new Date().toLocaleTimeString(),
        },
        ...previous,
      ].slice(0, 15)
    );
  }, []);

  const getApi = useCallback(() => {
    if (!window.Fingerprint?.WebApi) {
      throw new Error("DigitalPersona WebSDK is not loaded.");
    }

    if (!apiRef.current) {
      apiRef.current = new window.Fingerprint.WebApi();
    }

    return apiRef.current;
  }, []);

  // Convert a DigitalPersona PNG sample into a browser image.
  const convertSampleToImage = (sample) => {
    if (!sample) return "";

    if (typeof sample === "object") {
      sample =
        sample.Data ||
        sample.data ||
        sample.SampleData ||
        sample.sampleData ||
        sample;
    }

    if (typeof sample !== "string") return "";

    if (sample.startsWith("data:image/")) {
      return sample;
    }

    const base64 = window.Fingerprint.b64UrlTo64(sample);

    return `data:image/png;base64,${base64}`;
  };

  // Register SDK events.
  useEffect(() => {
    let api;

    try {
      api = getApi();

      const events = [
        {
          name: "DeviceConnected",
          handler: () => {
            setIsConnected(true);
            setStatus("Reader connected");
            addLog("Fingerprint reader connected.", "success");
          },
        },
        {
          name: "DeviceDisconnected",
          handler: () => {
            setIsConnected(false);
            setIsCapturing(false);
            setStatus("Reader disconnected");
            addLog("Fingerprint reader disconnected.", "warning");
          },
        },
        {
          name: "AcquisitionStarted",
          handler: () => {
            setIsCapturing(true);
            setStatus("Waiting for fingerprint");
            addLog("Fingerprint acquisition started.", "success");
          },
        },
        {
          name: "AcquisitionStopped",
          handler: () => {
            setIsCapturing(false);
            setStatus("Capture stopped");
            addLog("Fingerprint acquisition stopped.");
          },
        },
        {
          name: "QualityReported",
          handler: (event) => {
            setQuality(
              String(event.quality ?? event.Quality ?? "Unknown")
            );
          },
        },
        {
          name: "SamplesAcquired",
          handler: (event) => {
            try {
              let samples = event.samples;

              if (typeof samples === "string") {
                samples = JSON.parse(samples);
              }

              if (!Array.isArray(samples)) {
                samples = [samples];
              }

              const validSamples = samples.filter(Boolean);

              if (!validSamples.length) {
                addLog("Sample event received without image data.", "warning");
                return;
              }

              const latestSample = validSamples[validSamples.length - 1];
              const image = convertSampleToImage(latestSample);

              if (image) {
                setFingerprintImage(image);
                setSampleCount((previous) => previous + validSamples.length);
                setStatus("Fingerprint image received");

                addLog(
                  `${validSamples.length} fingerprint sample(s) received.`,
                  "success"
                );
              } else {
                addLog("Could not convert fingerprint sample to an image.", "error");
              }
            } catch (err) {
              setError(err.message || "Could not process fingerprint sample.");
              addLog("Fingerprint sample processing failed.", "error");
            }
          },
        },
        {
          name: "ErrorOccurred",
          handler: (event) => {
            const message =
              event?.message ||
              event?.error ||
              "Fingerprint reader error.";

            setError(String(message));
            setStatus("Device error");
            addLog(String(message), "error");
          },
        },
        {
          name: "CommunicationFailed",
          handler: () => {
            setIsConnected(false);
            setIsCapturing(false);
            setStatus("Communication failed");
            setError("Communication with DigitalPersona client failed.");
            addLog("Communication with local client failed.", "error");
          },
        },
      ];

      events.forEach(({ name, handler }) => {
        api.on(name, handler);
        handlersRef.current.push({ name, handler });
      });
    } catch (err) {
      setError(err.message);
      setStatus("SDK unavailable");
      addLog(err.message, "error");
    }

    return () => {
      if (apiRef.current) {
        handlersRef.current.forEach(({ name, handler }) => {
          apiRef.current.off(name, handler);
        });

        handlersRef.current = [];
      }
    };
  }, [getApi, addLog]);

  // Detect fingerprint reader.
  const scanDevices = async () => {
    setIsLoading(true);
    setError("");

    try {
      const api = getApi();
      const readerIds = await api.enumerateDevices();

      if (!readerIds || readerIds.length === 0) {
        setDevices([]);
        setSelectedDevice("");
        setIsConnected(false);
        setStatus("No reader found");
        setError("No DigitalPersona fingerprint reader detected.");

        addLog("No fingerprint reader detected.", "warning");
        return;
      }

      const readerDetails = await Promise.all(
        readerIds.map(async (id) => {
          try {
            const info = await api.getDeviceInfo(id);

            return {
              id,
              name:
                info?.deviceName ||
                info?.DeviceName ||
                info?.name ||
                "DigitalPersona Fingerprint Reader",
              model:
                info?.model ||
                info?.Model ||
                "U.are.U Fingerprint Reader",
              serialNumber:
                info?.serialNumber ||
                info?.SerialNumber ||
                "Not available",
            };
          } catch {
            return {
              id,
              name: "DigitalPersona Fingerprint Reader",
              model: "U.are.U Fingerprint Reader",
              serialNumber: "Not available",
            };
          }
        })
      );

      setDevices(readerDetails);
      setSelectedDevice(readerDetails[0].id);
      setIsConnected(true);
      setStatus("Reader detected");

      addLog(`${readerDetails.length} reader(s) detected.`, "success");
    } catch (err) {
      setError(err.message || "Reader detection failed.");
      setStatus("Detection failed");
      addLog(err.message || "Reader detection failed.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Start fingerprint capture.
  const startCapture = async () => {
    if (!selectedDevice) {
      setError("Detect and select a fingerprint reader first.");
      return;
    }

    try {
      setError("");
      setFingerprintImage("");
      setSampleCount(0);
      setQuality("Not available");

      const api = getApi();

      await api.startAcquisition(
        window.Fingerprint.SampleFormat.PngImage,
        selectedDevice
      );

      setIsCapturing(true);
      setStatus("Waiting for fingerprint");

      addLog("Fingerprint capture request sent.", "success");
    } catch (err) {
      setIsCapturing(false);
      setError(err.message || "Could not start fingerprint capture.");
      setStatus("Capture failed");
      addLog(err.message || "Capture failed.", "error");
    }
  };

  // Stop fingerprint capture.
  const stopCapture = async () => {
    if (!selectedDevice) return;

    try {
      const api = getApi();

      await api.stopAcquisition(selectedDevice);

      setIsCapturing(false);
      setStatus("Capture stopped");

      addLog("Fingerprint capture stopped by user.");
    } catch (err) {
      setError(err.message || "Could not stop fingerprint capture.");
      addLog(err.message || "Stop capture failed.", "error");
    }
  };

  const resetTest = () => {
    setFingerprintImage("");
    setSampleCount(0);
    setQuality("Not available");
    setError("");
    setLogs([]);
    setStatus("Ready to connect");
  };

  const selectedReader = devices.find(
    (device) => device.id === selectedDevice
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
              <FiShield />
              BioTrack Hardware Integration
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Fingerprint Reader Test
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Connect and test your DigitalPersona U.are.U 4500 reader.
            </p>
          </div>

          <button
            onClick={resetTest}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <FiRefreshCw />
            Reset test
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Reader status</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {isConnected ? "Connected" : "Not connected"}
                </h3>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <FiCpu size={22} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {devices.length} reader(s) detected
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Capture status</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {isCapturing ? "Capturing" : "Inactive"}
                </h3>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FiActivity size={22} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {isCapturing ? "Place your finger on reader" : "Not scanning"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Samples received</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  {sampleCount}
                </h3>
              </div>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <FiCheckCircle size={22} />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Fingerprint samples received
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          <div className="space-y-6 lg:col-span-2">

            {/* Hardware */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <FiCpu size={20} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Fingerprint Hardware
                  </h2>
                  <p className="text-xs text-slate-500">
                    DigitalPersona WebSDK connection
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Detected fingerprint reader
                  </label>

                  <select
                    value={selectedDevice}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    disabled={!devices.length || isCapturing}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                  >
                    <option value="">No reader selected</option>
                    {devices.map((device) => (
                      <option key={device.id} value={device.id}>
                        {device.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedReader && (
                  <div className="rounded-lg bg-slate-50 p-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-slate-500">Reader model</p>
                        <p className="mt-1 text-sm font-medium text-slate-800">
                          {selectedReader.model}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Serial number</p>
                        <p className="mt-1 text-sm font-medium text-slate-800">
                          {selectedReader.serialNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                  <button
                    onClick={scanDevices}
                    disabled={isLoading || isCapturing}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    <FiRefreshCw />
                    {isLoading ? "Detecting reader..." : "Detect fingerprint reader"}
                  </button>

                  {!isCapturing ? (
                    <button
                      onClick={startCapture}
                      disabled={!selectedDevice || isLoading}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      <FiPower />
                      Start capture
                    </button>
                  ) : (
                    <button
                      onClick={stopCapture}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      <FiPower />
                      Stop capture
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Fingerprint image preview */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Live Fingerprint Preview
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Latest image received from the fingerprint reader
                  </p>
                </div>

                <FiImage className="text-xl text-blue-600" />
              </div>

              <div className="mt-5 flex min-h-[320px] items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-950 p-4">
                {fingerprintImage ? (
                  <img
                    src={fingerprintImage}
                    alt="Captured fingerprint"
                    className="max-h-[420px] max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <div
                      className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full ${
                        isCapturing
                          ? "animate-pulse bg-blue-500/20 text-blue-400"
                          : "bg-slate-800 text-slate-500"
                      }`}
                    >
                      <FiCpu size={38} />
                    </div>

                    <h3 className="font-semibold text-white">
                      {isCapturing
                        ? "Waiting for fingerprint image"
                        : "No fingerprint image yet"}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {isCapturing
                        ? "Place your finger firmly on the scanner."
                        : "Start capture to display the fingerprint image here."}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-slate-500">
                  Status: <span className="font-medium text-slate-800">{status}</span>
                </div>

                <div className="text-sm text-slate-500">
                  Quality: <span className="font-medium text-slate-800">{quality}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-6">

            {/* Connection status */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-slate-900">
                Connection status
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">WebSDK loaded</span>
                  <span className="text-xs font-semibold text-green-600">
                    {window.Fingerprint?.WebApi ? "Available" : "Unavailable"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Reader detected</span>
                  <span className={`text-xs font-semibold ${isConnected ? "text-green-600" : "text-slate-500"}`}>
                    {isConnected ? "Yes" : "No"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Capture</span>
                  <span className={`text-xs font-semibold ${isCapturing ? "text-blue-600" : "text-slate-500"}`}>
                    {isCapturing ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>

            {/* Activity log */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Activity log</h2>
                <FiActivity className="text-slate-400" />
              </div>

              <div className="mt-4 space-y-3">
                {logs.length === 0 ? (
                  <p className="py-6 text-center text-sm text-slate-400">
                    No activity yet.
                  </p>
                ) : (
                  logs.map((log) => (
                    <div
                      key={log.id}
                      className="flex gap-3 border-b border-slate-100 pb-3 last:border-0"
                    >
                      <div className="mt-0.5">
                        {log.type === "success" ? (
                          <FiCheckCircle className="text-green-500" />
                        ) : log.type === "error" || log.type === "warning" ? (
                          <FiAlertCircle className="text-red-500" />
                        ) : (
                          <FiActivity className="text-blue-500" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="break-words text-xs text-slate-700">
                          {log.message}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {log.time}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <div className="flex items-start gap-2">
                  <FiAlertCircle className="mt-0.5 shrink-0 text-red-600" />
                  <div>
                    <h3 className="text-sm font-semibold text-red-800">
                      Error
                    </h3>
                    <p className="mt-1 break-words text-xs leading-5 text-red-700">
                      {error}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
              <h3 className="text-sm font-semibold text-blue-900">
                Testing instructions
              </h3>

              <ol className="mt-3 list-inside list-decimal space-y-2 text-xs leading-5 text-blue-800">
                <li>Connect the USB fingerprint reader.</li>
                <li>Detect the fingerprint reader.</li>
                <li>Click Start capture.</li>
                <li>Place your finger on the scanner.</li>
                <li>Wait for the fingerprint image to appear.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FingerprintTest;
