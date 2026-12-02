# dev101

这是 NBTCA 新社员的练习仓库。你在这里写一段自我介绍，提交自己的第一个 Pull Request（PR），请社员审过后合并进来。

整个过程都在浏览器里完成，不用装软件，学什么专业都能照着做。以后给[文档站](https://docs.nbtca.space)和[协会博客](https://nbtca.space/blog)投稿，也是这套流程。

## 动手之前

这个仓库谁都能看到，你提交的内容和改动记录会一直保留。手机号、学号、班级和宿舍号都不要写，不想公开的真名也别写。

你不能直接改仓库的主分支，只能通过 PR 提出修改，请社员审过后再合并。审稿人提的意见针对内容，照着改就行。

一个 PR 只做一件事。在这里练习时，只能新增或修改 `members/` 下你自己的文件，改了别的文件，自动检查会拦下来。

## 第一步：注册 GitHub 账号

在 <https://github.com> 注册账号。以后每次提交都会显示你的用户名，选一个愿意长期用的。

有学校的教育邮箱，就用它注册，以后还能申请学生优惠，方法见[教育邮箱](https://docs.nbtca.space/tutorial/manual/edu-email)。

## 第二步：新建你的自我介绍

1. 打开本仓库的 `members` 文件夹：<https://github.com/nbtca/dev101/tree/main/members>。
2. 单击右上角的 **Add file**，再单击 **Create new file**。GitHub 会提示你先把仓库复制（fork）一份到自己账号下，同意就行。
3. 文件名填 `你的GitHub用户名.md`，例如 `octocat.md`。
4. 把下面的模板粘贴进去，改成自己的内容：

   ```markdown
   ---
   name: "你想被怎么称呼"
   github: "你的GitHub用户名"
   major: "你的专业"
   joined: 2026-09
   ---

   用一两句话介绍自己，比如对什么感兴趣，想在协会做什么。

   ![一句话描述这张图](https://图片的网址)
   ```

   两行 `---` 之间是元信息，四项都要填，`joined` 写你入会的年份和月份。图片可以不放。要放的话，网址用 `https://` 开头，方括号里用一句话描述画面，看不到图片的人靠它知道图上是什么。更多排版写法见 [Markdown](https://docs.nbtca.space/tutorial/markdown)。
5. 单击右上角的 **Commit changes**，在弹窗里用一句话说明这次做了什么，例如“新增 octocat 的自我介绍”，再单击 **Propose changes**。

## 第三步：创建 PR

1. 上一步提交后，页面会显示你的改动和 **Create pull request** 按钮。单击它。
2. 确认上方写的是把你的分支合并到 `nbtca/dev101` 的 `main`。
3. 标题沿用刚才那句话，单击 **Create pull request**。

**验证**：页面跳到一个编号为 `#数字` 的 PR，下方显示自动检查正在运行。

## 第四步：看检查结果，等待审稿

检查通过，会显示绿色的对勾。检查没通过，会显示红色的叉，单击 **Details** 就能看到用中文写的修改说明。

要修改时，回到你复制的仓库，打开同一个文件，单击铅笔图标，改完再提交。PR 会自动更新，不用重开。审稿人在 PR 里留言提意见，也按这个方法改。

审稿通过、PR 合并以后，你的自我介绍就会出现在 `members/` 里。

## 接下来

练完以后，可以去文档站改一页或者新建一页，方法见《[写一页文档](https://docs.nbtca.space/tutorial/manual/writing-documents)》。想给协会博客投稿，读《[撰写并发布你的第一篇 NBTCA 博客](https://docs.nbtca.space/process/2025/nbtca-post)》。想弄明白分支和合并背后的原理，读《[Git 的理念与模型](https://docs.nbtca.space/tutorial/git-concepts)》。

## 写给审稿人

自动检查只管格式。审稿时还要看有没有不该公开的个人信息，以及内容是不是本人写的、能不能公开。

发现问题，就在 PR 里留言，说清楚改什么、为什么要改。不要替新社员改好后直接合并，让他们自己走一遍修改的流程，这个练习才有用。

在本地运行 `node scripts/check.mjs` 可以做同样的检查，需要 Node 22 或更高版本。
