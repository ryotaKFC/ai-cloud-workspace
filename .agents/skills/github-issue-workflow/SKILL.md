---
name: github-issue-workflow
description: GitHub Issueを使って開発作業の範囲と経緯を管理する。実装、修正、仕様変更、不具合調査に着手するときは、Issue番号の指定がなくても必ず使う。作業中に別の問題やバグを見つけたときも使う。
---

# GitHub Issueの運用

## 着手前にIssueを読む

1. ユーザーが指定したIssueのURLまたは番号を使う。番号だけの場合は、対象リポジトリのIssueとして解決する。
2. 指定がなければ、対象リポジトリで依頼に対応する既存Issueを検索する。候補が複数あり、作業範囲が変わる場合は対象を確認する。該当するIssueがなければ依頼内容からIssueを作成する。作成の許可が必要な場合は先に得る。
3. 作業に着手する前に、対象Issueの本文、状態、コメントを読み、目的、対象範囲、完了条件、議論で決まった変更を確認する。作成したIssueも読み直す。読み取れない場合は、アクセスできる手段を確認し、読めるまで着手を保留する。

GitHub連携ツールを優先し、必要な操作に対応していなければGitHub CLIを使う。例えばIssueの読み取りには `gh issue view 42 --repo OWNER/REPO --json title,body,state,comments,url` を使える。

## 作業中に見つけた問題を扱う

1. 現在のIssueの完了条件を満たすために、その修正自体が必要なら現在のIssueで扱う。独立して修正・確認できる問題や、現在の作業を妨げる別の不具合は、原則として別Issueで扱う。
2. 同じ問題のIssueがあれば再利用する。なければ、見つけた問題、実際と期待の挙動、再現手順または根拠、確認できた影響を記録し、発見元のIssueにリンクする。起票時は [technical-writing-density](../technical-writing-density/SKILL.md) と [writing-clearly-and-concisely](../writing-clearly-and-concisely/SKILL.md) を使う。
3. 別Issueの修正に着手する場合は、そのIssueの本文とコメントを読んでから独立した差分で進める。元の作業を続けられるなら先に完了する。別Issueが元の作業を妨げる場合は依存関係を明示し、作業範囲を確認してから切り替える。
4. 作業報告には、対応したIssueと、作成または再利用した別Issueへのリンクを載せる。別Issueの対応が残る場合はその状態も記載する。
