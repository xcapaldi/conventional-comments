import Platform, { TOOLBAR_MARKER_CLASS } from "./platform.js";

// --- Components of a Conventional Comment ---

export const LABELS = [
  { label: "praise", desc: "Highlight something positive.", color: "#28A745" },
  {
    label: "nitpick",
    desc: "Minor, non-blocking issues (style, naming...).",
    color: "#F59E0B",
  },
  {
    label: "suggestion",
    desc: "Suggest specific improvements.",
    color: "#3B82F6",
  },
  { label: "issue", desc: "Point out a blocking problem.", color: "#EF4444" },
  { label: "question", desc: "Ask for clarification.", color: "#8B5CF6" },
  { label: "thought", desc: "Share a reflection or idea.", color: "#6B7280" },
  { label: "chore", desc: "Request a minor, non-code task.", color: "#F97316" },
];

export const DECORATIONS = [
  {
    label: "non-blocking",
    desc: "Optional change, doesn't block merge.",
    color: "#9CA3AF",
  },
  {
    label: "blocking",
    desc: "Must be addressed before merge.",
    color: "#374151",
  },
  {
    label: "if-minor",
    desc: "Address if the effort is small.",
    color: "#14B8A6",
  },
];

// --- Selector for formatted Conventional Comments ---

export const PLAIN_CC_REGEX =
  /^\s*(?:(praise|nitpick|suggestion|issue|question|thought|chore)\s*(?:\((non-blocking|blocking|if-minor)\))?:)\s*/;

// --- Toolbar selector Constants ---

const TOOLBAR_ID_PREFIX = "conventional-comments-toolbar-";

// --- Global Counters ---

let toolbarCounter = 0;

// --- Core Function: Update Comment Prefix (Plain Text) ---

function updateCommentPrefix(toolbar, textarea) {
  const currentValue = textarea.value;
  const originalSelectionStart = textarea.selectionStart;
  const originalSelectionEnd = textarea.selectionEnd;

  const newType = toolbar.dataset.selectedType;
  const newDecoration = toolbar.dataset.selectedDecoration;

  const match = currentValue.match(PLAIN_CC_REGEX);

  let initialPrefix = "";
  let subject = currentValue;

  if (match) {
    initialPrefix = match[0];
    subject = currentValue.substring(initialPrefix.length);
  }

  let newPrefix = newType;
  if (newDecoration) {
    newPrefix += ` (${newDecoration})`;
  }
  newPrefix += ": ";
  const newValue = newPrefix + subject;

  let newSelectionStart = 0;
  let newSelectionEnd = 0;

  if (newType) {
    newSelectionStart =
      originalSelectionStart - initialPrefix.length + newPrefix.length;
    newSelectionEnd =
      originalSelectionEnd - initialPrefix.length + newPrefix.length;
  } else {
    newSelectionStart = originalSelectionStart - initialPrefix.length;
    newSelectionEnd = originalSelectionEnd - initialPrefix.length;
  }

  textarea.value = newValue;
  textarea.selectionStart = Math.max(0, newSelectionStart);
  textarea.selectionEnd = Math.max(0, newSelectionEnd);

  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.dispatchEvent(new Event("change", { bubbles: true }));

  textarea.focus();
}

// --- Render Toolbar ---

function renderToolbar(toolbar, textarea) {
  const state = toolbar.dataset.state || "initial";
  const selectedType = toolbar.dataset.selectedType || null;
  const selectedDecoration = toolbar.dataset.selectedDecoration || null;

  toolbar.innerHTML = "";

  if (state === "initial" || state === "changeType") {
    LABELS.forEach((item) => {
      const button = document.createElement("button");
      button.textContent = item.label;
      button.title = item.desc;
      button.type = "button";
      button.classList.add("cc-button", `cc-button-${item.label}`);

      if (state === "changeType" && item.label === selectedType) {
        button.classList.add("cc-type-selected-highlight");
      }

      button.addEventListener("click", () => {
        const currentSelectedType = toolbar.dataset.selectedType;

        if (currentSelectedType === item.label) {
          toolbar.dataset.selectedType = "";
          toolbar.dataset.selectedDecoration = "";
          toolbar.dataset.state = "initial";

          textarea.value = textarea.value.replace(PLAIN_CC_REGEX, "");
          textarea.dispatchEvent(new Event("input", { bubbles: true }));
          textarea.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          toolbar.dataset.selectedType = item.label;
          toolbar.dataset.selectedDecoration = "";
          toolbar.dataset.state = "typeSelected";

          updateCommentPrefix(toolbar, textarea);
        }

        renderToolbar(toolbar, textarea);
      });
      toolbar.appendChild(button);
    });
  } else if (state === "typeSelected") {
    const typeLabel = document.createElement("span");
    typeLabel.textContent = selectedType;
    typeLabel.title = `Click to change type from '${selectedType}'`;
    typeLabel.classList.add("cc-selected-type-label");
    typeLabel.dataset.type = selectedType;

    typeLabel.addEventListener("click", () => {
      toolbar.dataset.state = "changeType";
      renderToolbar(toolbar, textarea);
    });
    toolbar.appendChild(typeLabel);

    const separator = document.createElement("span");
    separator.textContent = " > ";
    separator.classList.add("cc-separator");
    toolbar.appendChild(separator);

    DECORATIONS.forEach((decItem) => {
      const button = document.createElement("button");
      button.textContent = decItem.label;
      button.title = decItem.desc;
      button.type = "button";
      button.classList.add("cc-button", `cc-button-dec-${decItem.label}`);

      if (decItem.label === selectedDecoration) {
        button.classList.add("cc-decoration-selected-highlight");
      }

      button.addEventListener("click", () => {
        const currentSelectedDecoration = toolbar.dataset.selectedDecoration;

        if (currentSelectedDecoration === decItem.label) {
          toolbar.dataset.selectedDecoration = "";
          updateCommentPrefix(toolbar, textarea);
        } else {
          toolbar.dataset.selectedDecoration = decItem.label;
          updateCommentPrefix(toolbar, textarea);
        }

        renderToolbar(toolbar, textarea);
      });
      toolbar.appendChild(button);
    });
  }
}

// --- Initialize Toolbar for a Textarea ---

function initializeToolbarForTextarea(textarea) {
  const textareaId =
    textarea.id ||
    textarea.name ||
    `cc-textarea-${Math.random().toString(36).substring(2, 9)}`;
  if (!textarea.id) textarea.id = textareaId;

  const toolbar = document.createElement("div");
  toolbar.id = `${TOOLBAR_ID_PREFIX}${toolbarCounter++}`;
  toolbar.dataset.textareaId = textarea.id;
  toolbar.classList.add("cc-toolbar");

  const initialState = extractInitialTextareaState(textarea);
  toolbar.dataset.state = initialState.state;
  toolbar.dataset.selectedType = initialState.label;
  toolbar.dataset.selectedDecoration = initialState.decorator;

  toolbar.style.display = "flex";

  renderToolbar(toolbar, textarea);

  if (textarea.classList.contains("prc-Textarea-TextArea-13q4j")) {
    const wrapper = textarea.closest("span");
    if (wrapper && wrapper.parentNode) {
      wrapper.parentNode.insertBefore(toolbar, wrapper);
    }
  } else {
    textarea.parentNode?.insertBefore(toolbar, textarea);
  }

  textarea.classList.add(TOOLBAR_MARKER_CLASS);
}

// --- Detect initial textarea state ---

function extractInitialTextareaState(textarea) {
  const initialValue = textarea.value;

  const plainMatch = initialValue.match(PLAIN_CC_REGEX);
  if (plainMatch) {
    return {
      state: "typeSelected",
      label: plainMatch[1],
      decorator: plainMatch[2],
    };
  }

  return {
    state: "initial",
    label: "",
    decorator: "",
  };
}

// --- Public: process comment areas ---

export function processCommentAreas() {
  const query = Platform.strategy.getUnprocessedTextareaQuery();
  const commentTextareas = document.querySelectorAll(query);

  commentTextareas.forEach((textarea) => {
    textarea.placeholder = "Add your comment here...";

    const commentBoxContainer = textarea.closest(".CommentBox-container");
    if (commentBoxContainer) {
      const placeholderElement = commentBoxContainer.querySelector(
        ".CommentBox-placeholder"
      );
      if (placeholderElement) {
        placeholderElement.remove();
      }
    }

    if (!textarea.id) {
      textarea.id = `cc-textarea-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 7)}`;
    }

    initializeToolbarForTextarea(textarea);
  });
}

// --- Helpers for content.js ---

export function checkAndInitializeAddedTextareas(node) {
  const query = Platform.strategy.getUnprocessedTextareaQuery();
  if (
    node.matches &&
    node.matches(query) &&
    !node.classList.contains(TOOLBAR_MARKER_CLASS)
  ) {
    node.placeholder = "";
    initializeToolbarForTextarea(node);
  } else if (node.querySelectorAll) {
    const textareas = node.querySelectorAll(query);
    textareas.forEach((textarea) => {
      textarea.placeholder = "Add your comment here...";
      const commentBoxContainer = textarea.closest(".CommentBox-container");
      if (commentBoxContainer) {
        const placeholderElement = commentBoxContainer.querySelector(
          ".CommentBox-placeholder"
        );
        if (placeholderElement) {
          placeholderElement.remove();
        }
      }

      if (!textarea.id) {
        textarea.id = `cc-textarea-${Date.now()}-${Math.random()
          .toString(36)
          .substring(2, 7)}`;
      }

      initializeToolbarForTextarea(textarea);
    });
  }
}
