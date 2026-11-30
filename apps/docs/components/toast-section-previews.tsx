"use client";

import { Button, blockingToast, toast } from "@dsnewline/ui";
import type { SectionPreview } from "@/components/component-section-previews";

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>;
}

export function getToastSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <Row>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast(ru ? "Сохранено" : "Saved")}
          >
            {ru ? "Default" : "Default"}
          </Button>
          <Button
            size="sm"
            onClick={() => toast.success(ru ? "Готово" : "Success")}
          >
            Success
          </Button>
        </Row>
      ),
    },
    types: {
      preview: (
        <Row>
          <Button size="sm" variant="outline" onClick={() => toast(ru ? "Обычное" : "Default")}>
            Default
          </Button>
          <Button size="sm" onClick={() => toast.success(ru ? "Успех" : "Success")}>
            Success
          </Button>
          <Button size="sm" variant="destructive" onClick={() => toast.error(ru ? "Ошибка" : "Error")}>
            Error
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.warning(ru ? "Внимание" : "Warning")}>
            Warning
          </Button>
          <Button size="sm" variant="secondary" onClick={() => toast.info(ru ? "Инфо" : "Info")}>
            Info
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const id = toast.loading(ru ? "Загрузка…" : "Loading…");
              window.setTimeout(() => toast.dismiss(id), 1800);
            }}
          >
            Loading
          </Button>
        </Row>
      ),
      code: `toast("Hello")
toast.success("Saved")
toast.error("Failed")
toast.warning("Check")
toast.info("Tip")
toast.loading("…")`,
    },
    promise: {
      preview: (
        <Button
          size="sm"
          onClick={() =>
            toast.promise(
              () => new Promise((resolve) => setTimeout(resolve, 1200)),
              {
                loading: ru ? "Сохраняем…" : "Saving…",
                success: ru ? "Сохранено" : "Saved",
                error: ru ? "Не удалось" : "Failed",
              },
            )
          }
        >
          Promise
        </Button>
      ),
      code: `toast.promise(save(), { loading, success, error })`,
    },
    progress: {
      preview: (
        <Button
          size="sm"
          onClick={() => {
            const id = toast.progress(ru ? "Обработка" : "Processing", { progress: 8 });
            let value = 8;
            const timer = window.setInterval(() => {
              value += 18;
              toast.progress(ru ? "Обработка" : "Processing", { id, progress: Math.min(value, 100) });
              if (value >= 100) {
                window.clearInterval(timer);
                window.setTimeout(() => toast.dismiss(id), 400);
              }
            }, 280);
          }}
        >
          Progress
        </Button>
      ),
      code: `const id = toast.progress("Processing", { progress: 10 })`,
    },
    actions: {
      preview: (
        <Row>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.action(ru ? "Файл готов" : "File ready", {
                actionLabel: ru ? "Открыть" : "Open",
                onAction: () => undefined,
              })
            }
          >
            Action
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.undo(ru ? "Удалено" : "Deleted", {
                onUndo: () => toast.success(ru ? "Отменено" : "Undone"),
              })
            }
          >
            Undo
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.confirm(ru ? "Удалить проект?" : "Delete project?", {
                onConfirm: () => toast.success(ru ? "Удалено" : "Deleted"),
              })
            }
          >
            Confirm
          </Button>
        </Row>
      ),
      code: `toast.action("Ready", { actionLabel: "Open", onAction })
toast.undo("Deleted", { onUndo })
toast.confirm("Sure?", { onConfirm })`,
    },
    rich: {
      preview: (
        <Row>
          <Button
            size="sm"
            onClick={() =>
              toast.rich({
                title: ru ? "Обновление профиля" : "Profile updated",
                description: ru ? "Имя и аватар сохранены." : "Name and avatar saved.",
                status: "success",
              })
            }
          >
            Rich
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.avatar(ru ? "Новый комментарий" : "New comment", {
                description: "Ada Lovelace",
                avatarSrc: "https://i.pravatar.cc/80?u=ada",
                avatarFallback: "AL",
              })
            }
          >
            Avatar
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.message(ru ? "Привет!" : "Hey there!", {
                description: ru ? "Новое сообщение" : "New message",
              })
            }
          >
            Message
          </Button>
        </Row>
      ),
      code: `toast.rich({ title, description, status: "success" })
toast.avatar("Comment", { avatarSrc })
toast.message("Hey!")`,
    },
    media: {
      preview: (
        <Row>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.image(ru ? "Скриншот" : "Screenshot", {
                imageSrc:
                  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=240&fit=crop",
              })
            }
          >
            Image
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.file(ru ? "Документ" : "Document", {
                fileName: "brief.pdf",
                fileMeta: "2.4 MB",
              })
            }
          >
            File
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.upload(ru ? "Загрузка…" : "Uploading…", { progress: 42 })}
          >
            Upload
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.download(ru ? "Скачивание…" : "Downloading…", { progress: 67 })}
          >
            Download
          </Button>
        </Row>
      ),
      code: `toast.image("Shot", { imageSrc })
toast.file("Doc", { fileName: "a.pdf" })
toast.upload("…", { progress: 40 })
toast.download("…", { progress: 70 })`,
    },
    system: {
      preview: (
        <Row>
          <Button size="sm" variant="outline" onClick={() => toast.network(false)}>
            Offline
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.network(true)}>
            Online
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.update(ru ? "Доступно обновление" : "Update available", {
                onAction: () => toast.success(ru ? "Обновляем" : "Updating"),
              })
            }
          >
            Update
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.system(ru ? "Техработы в 23:00" : "Maintenance at 23:00")}
          >
            System
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.countdown(ru ? "Сессия истечёт" : "Session ends", { countdown: 5 })
            }
          >
            Countdown
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.grouped(ru ? "Новые события" : "New events", { groupId: "events" })
            }
          >
            Grouped
          </Button>
        </Row>
      ),
      code: `toast.network(false)
toast.update("Update available", { onAction })
toast.system("Maintenance")
toast.countdown("Ends", { countdown: 5 })
toast.grouped("Events", { groupId: "events" })`,
    },
    layouts: {
      preview: (
        <Row>
          <Button size="sm" onClick={() => toast.banner(ru ? "Широкий баннер" : "Wide banner")}>
            Banner
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.center(ru ? "Сохранено" : "Saved")}
          >
            Center
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.hud(ru ? "Готово" : "Done")}
          >
            HUD
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.floating(ru ? "Плавающее" : "Floating")}
          >
            Floating
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.island(ru ? "Остров" : "Island")}
          >
            Island
          </Button>
        </Row>
      ),
      code: `toast.banner("…")
toast.center("…")
toast.hud("Done")
toast.floating("…")
toast.island("…")`,
    },
    positions: {
      preview: (
        <Row>
          {(
            [
              "top-left",
              "top-center",
              "top-right",
              "center-left",
              "center",
              "center-right",
              "bottom-left",
              "bottom-center",
              "bottom-right",
            ] as const
          ).map((position) => (
            <Button
              key={position}
              size="sm"
              variant="outline"
              onClick={() => toast(position, { position })}
            >
              {position}
            </Button>
          ))}
        </Row>
      ),
      code: `toast("Hi", { position: "top-left" })
// Toaster position="bottom-right"`,
    },
    sizes: {
      preview: (
        <Row>
          {(["xs", "sm", "md", "lg", "xl", "full"] as const).map((size) => (
            <Button
              key={size}
              size="sm"
              variant="outline"
              onClick={() => toast(size.toUpperCase(), { size })}
            >
              {size}
            </Button>
          ))}
        </Row>
      ),
      code: `toast("Hello", { size: "lg" })`,
    },
    variants: {
      preview: (
        <Row>
          {(
            [
              "default",
              "solid",
              "soft",
              "outline",
              "glass",
              "elevated",
              "minimal",
              "compact",
              "gradient",
              "monochrome",
              "inverted",
              "ios",
            ] as const
          ).map((variant) => (
            <Button
              key={variant}
              size="sm"
              variant="outline"
              onClick={() => toast(variant, { variant })}
            >
              {variant}
            </Button>
          ))}
        </Row>
      ),
      code: `toast("Hello", { variant: "glass" })`,
    },
    animations: {
      preview: (
        <Row>
          {(
            [
              "fade",
              "slide",
              "scale",
              "pop",
              "spring",
              "bounce",
              "blur",
              "flip",
              "elastic",
              "expand",
              "collapse",
              "none",
            ] as const
          ).map((animation) => (
            <Button
              key={animation}
              size="sm"
              variant="outline"
              onClick={() => toast(animation, { animation })}
            >
              {animation}
            </Button>
          ))}
        </Row>
      ),
      code: `toast("Hi", { animation: "spring", enterAnimation: "pop" })`,
    },
    persistent: {
      preview: (
        <Row>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.persistent(ru ? "Не закроется само" : "Stays until dismissed")}
          >
            Persistent
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.dismissible(ru ? "С крестиком" : "With close")}
          >
            Dismissible
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.silent(ru ? "Тихий" : "Silent")}
          >
            Silent
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast.custom(
                <div className="text-sm font-medium">{ru ? "Кастомный контент" : "Custom node"}</div>,
              )
            }
          >
            Custom
          </Button>
        </Row>
      ),
      code: `toast.persistent("…")
toast.dismissible("…")
toast.silent("…")
toast.custom(<div>…</div>)`,
    },
    blocking: {
      preview: (
        <Row>
          <Button
            size="sm"
            onClick={() => {
              blockingToast.open({
                title: ru ? "Критическая операция" : "Critical operation",
                description: ru ? "Интерфейс заблокирован" : "UI is locked",
                mode: "spinner",
                cancelLabel: ru ? "Отмена" : "Cancel",
                onCancel: () => undefined,
              });
              window.setTimeout(() => blockingToast.success(ru ? "Готово" : "Done"), 1600);
            }}
          >
            Blocking
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              blockingToast.open({
                title: ru ? "Синхронизация" : "Syncing",
                mode: "bar",
                progress: 12,
              });
              let value = 12;
              const timer = window.setInterval(() => {
                value += 22;
                blockingToast.update({ progress: Math.min(value, 100) });
                if (value >= 100) {
                  window.clearInterval(timer);
                  blockingToast.success(ru ? "Синхронизировано" : "Synced");
                }
              }, 300);
            }}
          >
            Progress overlay
          </Button>
        </Row>
      ),
      code: `blockingToast.open({ title, mode: "spinner" })
blockingToast.update({ progress: 40 })
blockingToast.success("Done")`,
    },
  };
}
