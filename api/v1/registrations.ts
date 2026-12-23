/**
 * Registration is unavailable until a replacement submission backend is configured.
 * Keep this endpoint compatible with the existing Join form's error handling.
 */
export default function handler(req: { method?: string }, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed." });
  }

  return res.status(503).json({
    success: false,
    error: "Online registration is temporarily unavailable. Please contact Chola FC to register.",
  });
}
