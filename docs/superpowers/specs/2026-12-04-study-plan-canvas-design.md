# Study Plan canvas and Eraser export

Replace the Excalidraw editor on `/plan/study-plan` with a native SVG canvas. Users draw and label rectangles and ellipses, connect shapes, drag them, and delete selections inside the page. The integration with Eraser is a file export; editing and saving require no Eraser account.

Keep the existing board tabs, create/rename/delete actions, fullscreen control and debounced autosave. Mount the editor per board ID. Pass the board ID with each edit so a delayed save cannot write one board's drawing to another. Surface save failures and retain unsaved edits for retry.

Use the existing `scene` string to store a versioned document. On load, distinguish new empty boards, supported documents, legacy Excalidraw scenes and unreadable data. Only the first two are editable. Offer the original `.excalidraw` download for legacy boards and a raw download for unreadable data. Opening either must never schedule a save.

Export the current board as `<board name>.eraserdiagram`: the line `freeform-diagram`, a blank line, then JSON containing the title and elements. Map shapes and labels to Eraser `Shape` elements and connectors to `Relationship` elements referencing stable IDs. See [Eraser's format](https://docs.eraser.io/freeform-diagram-format.md).

Remove the web Excalidraw dependency, stylesheet, serializer and obsolete Vitest configuration. Verify editing, switching boards before autosave, reloading, export structure, and byte-for-byte legacy download. Run typecheck, lint and tests.
