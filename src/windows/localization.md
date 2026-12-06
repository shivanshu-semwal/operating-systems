# Languages, locales, and input

Windows language and regional support includes several settings that should
not be confused:

- **Display language** controls translated Windows interface text where
  supported.
- **Preferred languages** affect per-user language preferences and can be
  used by Windows and applications to select resources.
- **Regional format** controls conventions such as dates, times, numbers,
  and currency.
- **Keyboard layouts and input methods** control how keystrokes or composed
  input produce text.
- **System locale for non-Unicode programs** is a compatibility setting for
  older applications that do not use Unicode; it is not the same as the
  user's display language or regional format.

The standards and shared terminology are summarized in
[Operating system resources](../resources.md#languages-locales-and-internationalization).
Windows exposes its own settings and APIs, and supported capabilities vary
by Windows edition, release, and installed language components.

## Configure language and region

Open **Settings → Time & language → Language & region** to add a language,
choose a Windows display language where available, and manage language
features and keyboards. **Settings → Time & language → Region** controls
regional formats. Sign-out or a restart may be needed for some changes to
take effect.

A language pack provides localized Windows interface resources. Some
languages may instead be available as a language interface pack or have
partial coverage; language packs are version- and edition-dependent.
Installing a display language does not necessarily add every optional
feature, keyboard, speech component, or handwriting feature.

## Preferred languages and regional formats

Windows maintains a per-user preferred language list. Applications may use
that list to choose their interface language, but each application must
provide the relevant translation. Regional format settings are separate,
so a user can use one display language and another region's date, time, or
number conventions.

PowerShell can inspect the current user's language list, regional culture,
system locale, and any UI-language override:

```powershell
Get-WinUserLanguageList
Get-Culture
Get-WinSystemLocale
Get-WinUILanguageOverride
```

The International PowerShell module also provides cmdlets for managing
language preferences. Review the current list and Microsoft's documentation
before changing it; replacing the list can remove existing keyboards or
language preferences. Language availability may require downloading
additional components.

## Keyboard layouts and input methods

A keyboard layout maps physical key positions to characters; it does not
change the display language or regional formats. Input Method Editors (IMEs)
support text entry that requires composition, candidate selection, or
phonetic input. A language can have multiple keyboards or input methods.

Use the language entry under **Settings → Time & language → Language &
region** to add or remove a keyboard. The taskbar input indicator or
configured keyboard shortcut can switch among installed inputs. Available
layouts and IMEs depend on the selected language and installed features.

## Legacy non-Unicode applications

The **system locale** for non-Unicode programs affects how older applications
interpret text that uses legacy code pages. Changing it is a system-wide
compatibility change and may require a restart. It does not convert files or
make an application Unicode-aware. Prefer Unicode-capable software and
change this setting only when a specific legacy application requires it.

## Standards and identifiers

Windows uses language tags such as `en-US` in many modern interfaces, and
also has Windows-specific locale and language identifiers for compatibility
with older APIs. A language tag identifies language-related preferences; it
does not prescribe all date, number, or collation behavior. See
[IETF BCP 47](https://www.rfc-editor.org/rfc/rfc5646) and
[Microsoft's language identifier documentation](https://learn.microsoft.com/en-us/windows/win32/intl/language-identifiers)
for the distinction between tags and Windows identifiers.

## Further reading

- [Available language packs for Windows](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/available-language-packs-for-windows)
- [Get-WinUserLanguageList](https://learn.microsoft.com/en-us/powershell/module/international/get-winuserlanguagelist)
- [Set-WinUserLanguageList](https://learn.microsoft.com/en-us/powershell/module/international/set-winuserlanguagelist)
- [Microsoft: International features in Win32](https://learn.microsoft.com/en-us/windows/win32/intl/internationalization-portal)
