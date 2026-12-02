# dev101

NBTCA 新社员的练习仓库。在这里提交你的第一个 Pull Request（PR）：写一段自我介绍，交给别人评审，再合并进来。

整个过程都在浏览器里完成，不用装任何软件。不管你学什么专业，都可以照着做。练熟以后，给[文档站](https://docs.nbtca.space)和[协会博客](https://nbtca.space/blog)投稿，走的是同一套流程。

## 先弄懂三件事

- **你提交的内容是公开的。** 这个仓库对全世界可见，提交以后，改动记录会一直保留。不要写手机号、学号、班级、宿舍号，也不要用不想公开的真名。
- **PR 是请别人看你的改动。** 你不能直接改主分支，只能提出修改建议，由社员评审后合并。评审意见是对事不对人，按意见修改就好。
- **一个 PR 只做一件事。** 这里的练习只能新增或修改 `members/` 下你自己的那一个文件，改到别的文件，自动检查会拦下来。

## 第一步：注册 GitHub 账号

在 <https://github.com> 注册。用户名会出现在你所有的提交里，选一个你愿意长期使用的名字。

如果有学校的教育邮箱，用它注册，之后可以申请学生优惠，方法见[教育邮箱](https://docs.nbtca.space/tutorial/manual/edu-email)。

## 第二步：新建你的自我介绍

1. 打开本仓库的 `members` 文件夹：<https://github.com/nbtca/dev101/tree/main/members>。
2. 单击右上角的 **Add file**，再单击 **Create new file**。GitHub 会提示你先复制（fork）一份仓库到自己账号下，同意即可。
3. 文件名填 `你的GitHub用户名.md`，例如 `octocat.md`。
4. 把下面的模板粘贴进去，改成你自己的内容：

   ```markdown
   ---
   name: "你想被怎么称呼"
   github: "你的GitHub用户名"
   major: "你的专业"
   joined: 2026-09
   ---

   用一两句话介绍你自己：对什么感兴趣，想在协会做什么。

   ![一句话描述这张图](https://图片的网址)
   ```

   - 两行 `---` 之间是元信息，四项都要填。`joined` 写入会的年份和月份。
   - 图片可以不放。要放的话，用 `https://` 开头的网址，方括号里写一句话描述画面，给看不到图片的人读。
   - 想知道还能怎么排版，看 [Markdown](https://docs.nbtca.space/tutorial/markdown)。
5. 单击右上角的 **Commit changes**，在弹窗里用一句话写这次做了什么，例如“新增 octocat 的自我介绍”，再单击 **Propose changes**。

## 第三步：创建 PR

1. 上一步提交后，页面会显示你的改动和 **Create pull request** 按钮。单击它。
2. 确认上方写的是把你的分支合并进 `nbtca/dev101` 的 `main`。
3. 标题沿用刚才那句话，单击 **Create pull request**。

**验证**：页面跳到一个编号为 `#数字` 的 PR，下方显示自动检查正在运行。

## 第四步：看检查结果，等待评审

- 检查通过会显示绿色的对勾。
- 检查失败会显示红色的叉。单击 **Details**，里面用中文写着哪里要改。回到你复制的仓库，打开同一个文件，单击铅笔图标修改并提交。PR 会自动更新，不要重新开一个 PR。
- 评审人可能会留言提出修改意见，改法相同。
- 评审通过后，PR 会被合并，你的自我介绍就出现在 `members/` 里了。

## 接下来

- 改文档站的一页，或者新建一页：[写一页文档](https://docs.nbtca.space/tutorial/manual/writing-documents)。
- 给协会博客投稿：[撰写并发布你的第一篇 NBTCA 博客](https://docs.nbtca.space/process/2025/nbtca-post)。
- 想弄明白分支、合并到底在做什么：[Git 的理念与模型](https://docs.nbtca.space/tutorial/git-concepts)。

## 给评审人

- 自动检查只管格式。评审时再看两件事：有没有不该公开的个人信息，内容是不是本人写的、适合公开。
- 有问题就在 PR 里留言，说清楚改什么、为什么。不要替新社员改完直接合并，让他们自己走一遍修改的流程。
- 本地检查：`node scripts/check.mjs`，需要 Node 22 或更新的版本。
